import type { Resource } from '@blizzard-api/core';
import { describe, expect, test, vitest } from 'vitest';
import { BlizzardApiClient } from './client';
import type { ClientOptions, ClientOptionsOverrides } from './types';

/**
 * A client whose requests never leave the process, and whose retries are
 * immediate so the tests do not have to wait out a real backoff.
 * @param fetchMock The `fetch` stand-in to route every attempt through.
 * @param options Additional client options to merge in.
 * @returns A configured client.
 */
const createClient = (fetchMock: NonNullable<ClientOptions['kyOptions']>['fetch'], options?: ClientOptionsOverrides) =>
  new BlizzardApiClient({
    key: 'key',
    origin: 'eu',
    secret: 'secret',
    token: 'access',
    ...options,
    kyOptions: {
      fetch: fetchMock,
      //Immediate retries keep the tests fast. The attempt count is still owned by
      //the client, which maps `maxAttempts` onto ky's retry limit.
      retry: { delay: () => 0 },
      ...options?.kyOptions,
    },
  });

/**
 * Build a `fetch` stand-in that records every attempt and always answers with the
 * same status code. Handing it to ky through `kyOptions.fetch` exercises the
 * real ky retry pipeline, including the client's own retry configuration, without
 * any network access.
 * @param status The status code to answer every attempt with.
 * @returns The mock `fetch` and a function reporting the attempt count.
 */
const createFetch = (status: number) => {
  let attempts = 0;

  const fetchMock = vitest.fn(() => {
    attempts += 1;
    return Promise.resolve(Response.json({ status }, { status }));
  });

  return { attempts: () => attempts, fetchMock };
};

/**
 * Create a fetch mock that records request URLs and returns a successful JSON response.
 * @param body The response body to return.
 * @returns The mocked fetch function and recorded request URLs.
 */
const createUrlRecordingFetch = (body: unknown) => {
  const urls: Array<string> = [];
  const fetchMock = vitest.fn((input: Request | string | URL) => {
    urls.push(input instanceof Request ? input.url : input.toString());
    return Promise.resolve(Response.json(body));
  });

  return { fetchMock, urls };
};

describe('client request behavior', () => {
  test('should allow known locales from the map for any origin', () => {
    const validOptions: ClientOptions = { key: 'key', locale: 'en_US', origin: 'us', secret: 'secret' };
    expect(validOptions.locale).toBe('en_US');

    const crossRegionLocaleOptions: ClientOptions = {
      key: 'key',
      locale: 'de_DE',
      origin: 'us',
      secret: 'secret',
    };
    expect(crossRegionLocaleOptions.locale).toBe('de_DE');

    const invalidLocaleOptions: ClientOptions = {
      key: 'key',
      // @ts-expect-error Locale values must exist in the region-locale map
      locale: 'xx_XX',
      origin: 'us',
      secret: 'secret',
    };
    expect(invalidLocaleOptions.locale).toBe('xx_XX');

    // @ts-expect-error Locale values must exist in the region-locale map
    const invalidOverride: ClientOptionsOverrides = { locale: 'xx_XX', origin: 'us' };
    expect(invalidOverride.locale).toBe('xx_XX');
  });

  test.each([1, 2, 3, 5])('should make exactly %i attempts when rate limited', async (maxAttempts) => {
    const { attempts, fetchMock } = createFetch(429);
    const client = createClient(fetchMock, { maxAttempts });

    await expect(client.sendRequest({ path: 'test' })).rejects.toMatchObject({ response: { status: 429 } });
    expect(attempts()).toBe(maxAttempts);
  });

  test('should not retry a rate limit when retryOnRateLimit is false', async () => {
    const { attempts, fetchMock } = createFetch(429);
    const client = createClient(fetchMock, { maxAttempts: 5, retryOnRateLimit: false });

    await expect(client.sendRequest({ path: 'test' })).rejects.toMatchObject({ response: { status: 429 } });
    expect(attempts()).toBe(1);
  });

  test('should retry the token endpoint on a rate limit', async () => {
    const { attempts, fetchMock } = createFetch(429);
    const client = createClient(fetchMock, { maxAttempts: 3 });

    await expect(client.getAccessToken()).rejects.toMatchObject({ response: { status: 429 } });
    expect(attempts()).toBe(3);
  });

  test('should not retry the token endpoint when retryOnRateLimit is false', async () => {
    const { attempts, fetchMock } = createFetch(429);
    const client = createClient(fetchMock, { maxAttempts: 3, retryOnRateLimit: false });

    await expect(client.getAccessToken()).rejects.toMatchObject({ response: { status: 429 } });
    expect(attempts()).toBe(1);
  });

  test('should recover once the rate limit clears', async () => {
    let attempts = 0;

    //Rate limit the first two attempts, then succeed.
    const fetchMock = vitest.fn(() => {
      attempts += 1;

      return Promise.resolve(
        attempts < 3 ? Response.json({ status: 429 }, { status: 429 }) : Response.json({ name: 'recovered' }),
      );
    });

    const client = createClient(fetchMock, { maxAttempts: 3 });

    await expect(client.sendRequest<{ name: string }>({ path: 'test' })).resolves.toStrictEqual({
      name: 'recovered',
    });
    expect(attempts).toBe(3);
  });

  test('should honour a per request maxAttempts override', async () => {
    const { attempts, fetchMock } = createFetch(429);
    const client = createClient(fetchMock, { maxAttempts: 5 });

    await expect(client.sendRequest({ path: 'test' }, { maxAttempts: 2 })).rejects.toMatchObject({
      response: { status: 429 },
    });
    expect(attempts()).toBe(2);
  });

  test('should honour a per request retryOnRateLimit override', async () => {
    const { attempts, fetchMock } = createFetch(429);
    const client = createClient(fetchMock, { maxAttempts: 5 });

    await expect(client.sendRequest({ path: 'test' }, { retryOnRateLimit: false })).rejects.toMatchObject({
      response: { status: 429 },
    });
    expect(attempts()).toBe(1);
  });

  test('should continue retrying server errors when retryOnRateLimit is false', async () => {
    const { attempts, fetchMock } = createFetch(500);
    const client = createClient(fetchMock, { maxAttempts: 3, retryOnRateLimit: false });

    await expect(client.sendRequest({ path: 'test' })).rejects.toMatchObject({ response: { status: 500 } });
    expect(attempts()).toBe(3);
  });

  test('should use a protected resource token instead of the client token', () => {
    const client = createClient(vitest.fn());

    const resource: Resource<{ id: number }, object, true> = { path: 'test', token: 'user-token' };
    const config = client.getRequestConfig(resource);

    expect(config.headers.Authorization).toBe('Bearer user-token');
  });

  test('should allow a protected resource token when the client has no token', () => {
    const client = new BlizzardApiClient({ key: 'key', origin: 'eu', secret: 'secret' });

    const resource: Resource<{ id: number }, object, true> = { path: 'test', token: 'user-token' };
    const config = client.getRequestConfig(resource);

    expect(config.headers.Authorization).toBe('Bearer user-token');
  });

  test('should prefer a per-request token over a resource token', () => {
    const client = createClient(vitest.fn());
    const resource: Resource<{ id: number }, object, true> = { path: 'test', token: 'resource-token' };

    const config = client.getRequestConfig(resource, { token: 'request-token' });

    expect(config.headers.Authorization).toBe('Bearer request-token');
  });

  test('should prefer a resource token over the user-scoped token', () => {
    const client = createClient(vitest.fn()).withUserToken('scoped-token');
    const resource: Resource<{ id: number }, object, true> = { path: 'test', token: 'resource-token' };

    const config = client.getRequestConfig(resource);

    expect(config.headers.Authorization).toBe('Bearer resource-token');
  });

  test('should prefer a resource locale over the client default locale', () => {
    const client = createClient(vitest.fn());
    const config = client.getRequestConfig({ parameters: { locale: 'de_DE' }, path: 'test' });

    expect(config.searchParams.locale).toBe('de_DE');
  });

  test('should prefer a per-request locale over a resource locale', () => {
    const client = createClient(vitest.fn());
    const config = client.getRequestConfig({ parameters: { locale: 'de_DE' }, path: 'test' }, { locale: 'pt_BR' });

    expect(config.searchParams.locale).toBe('pt_BR');
  });

  test('should preserve per-request headers supplied as a Headers instance', async () => {
    const requests: Array<Request> = [];
    const fetchMock = vitest.fn((request: Request) => {
      requests.push(request);
      return Promise.resolve(Response.json({ ok: true }));
    });
    const client = createClient(fetchMock);

    await client.sendRequest(
      { path: 'test' },
      { kyOptions: { headers: new Headers({ authorization: 'Bearer request', 'x-custom': 'present' }) } },
    );

    expect(requests[0]?.headers.get('x-custom')).toBe('present');
    expect(requests[0]?.headers.get('authorization')).toBe('Bearer request');
  });

  test('should preserve per-request headers supplied as a tuple array', async () => {
    const requests: Array<Request> = [];
    const fetchMock = vitest.fn((request: Request) => {
      requests.push(request);
      return Promise.resolve(Response.json({ ok: true }));
    });
    const client = createClient(fetchMock);

    await client.sendRequest({ path: 'test' }, { kyOptions: { headers: [['x-custom', 'present']] as const } });

    expect(requests[0]?.headers.get('x-custom')).toBe('present');
    expect(requests[0]?.headers.get('authorization')).toBe('Bearer access');
  });

  test('should keep undefined per-request headers as deletion markers', async () => {
    const requests: Array<Request> = [];
    const fetchMock = vitest.fn((request: Request) => {
      requests.push(request);
      return Promise.resolve(Response.json({ ok: true }));
    });
    const client = createClient(fetchMock, { kyOptions: { headers: { 'x-default': 'present' } } });

    await client.sendRequest({ path: 'test' }, { kyOptions: { headers: { 'x-default': undefined } } });

    expect(requests[0]?.headers.has('x-default')).toBe(false);
  });

  test('should use a client-configured Ky JSON parser', async () => {
    const parseJson = vitest.fn((text: string, { request, response }: { request: Request; response: Response }) => ({
      body: text,
      requestPath: new URL(request.url).pathname,
      status: response.status,
    }));
    const fetchMock = vitest.fn(() => Promise.resolve(new Response('{"value":1}')));
    const client = createClient(fetchMock, { kyOptions: { parseJson } });

    const result = await client.sendRequest<{
      body: string;
      requestPath: string;
      status: number;
    }>({ path: 'test' });

    expect(result).toStrictEqual({ body: '{"value":1}', requestPath: '/test', status: 200 });
    expect(parseJson).toHaveBeenCalledTimes(1);
  });

  test('should let a per-request Ky JSON parser override the client parser', async () => {
    const clientParser = vitest.fn(() => ({ source: 'client' }));
    const requestParser = vitest.fn((text: string) => ({ source: text }));
    const fetchMock = vitest.fn(() => Promise.resolve(new Response('request-parser')));
    const client = createClient(fetchMock, { kyOptions: { parseJson: clientParser } });

    const result = await client.sendRequest<{ source: string }>(
      { path: 'test' },
      { kyOptions: { parseJson: requestParser } },
    );

    expect(result).toStrictEqual({ source: 'request-parser' });
    expect(requestParser).toHaveBeenCalledTimes(1);
    expect(clientParser).not.toHaveBeenCalled();
  });

  test('should return undefined for empty successful responses', async () => {
    const client = createClient(vitest.fn(() => Promise.resolve(new Response(''))));

    await expect(client.sendRequest({ path: 'test' })).resolves.toBeUndefined();
  });

  test('should return undefined for 204 responses', async () => {
    const client = createClient(vitest.fn(() => Promise.resolve(new Response(undefined, { status: 204 }))));

    await expect(client.sendRequest({ path: 'test' })).resolves.toBeUndefined();
  });

  test('should create an isolated client scoped to a user token', () => {
    const client = createClient(vitest.fn());
    const userClient = client.withUserToken('user-token');
    const protectedResource: Resource<{ id: number }, object, true> = { path: 'profile' };

    expect(userClient.getRequestConfig(protectedResource).headers.Authorization).toBe('Bearer user-token');
    expect(client.getRequestConfig({ path: 'public' }).headers.Authorization).toBe('Bearer access');
  });

  test('should allow a per-request token override on a user-scoped client', () => {
    const client = createClient(vitest.fn()).withUserToken('user-token');

    const config = client.getRequestConfig({ path: 'test' }, { token: 'request-token' });

    expect(config.headers.Authorization).toBe('Bearer request-token');
  });

  test('should reject an empty user token', () => {
    const client = createClient(vitest.fn());

    expect(() => client.withUserToken('')).toThrow('A user access token is required.');
  });

  test('should not retry a non rate limit error', async () => {
    const { attempts, fetchMock } = createFetch(404);
    const client = createClient(fetchMock, { maxAttempts: 3 });

    await expect(client.sendRequest({ path: 'test' })).rejects.toMatchObject({ response: { status: 404 } });
    expect(attempts()).toBe(1);
  });

  test('should not retry when kyOptions.retry is false on the client', async () => {
    const { attempts, fetchMock } = createFetch(500);
    const client = createClient(fetchMock, { kyOptions: { retry: false }, maxAttempts: 5 });

    await expect(client.sendRequest({ path: 'test' })).rejects.toMatchObject({ response: { status: 500 } });
    expect(attempts()).toBe(1);
  });

  test('should not retry when kyOptions.retry is false for a request', async () => {
    const { attempts, fetchMock } = createFetch(500);
    const client = createClient(fetchMock, { maxAttempts: 5 });

    await expect(client.sendRequest({ path: 'test' }, { kyOptions: { retry: false } })).rejects.toMatchObject({
      response: { status: 500 },
    });
    expect(attempts()).toBe(1);
  });
});

describe('OAuth endpoint selection', () => {
  test.each([
    { expectedHost: 'oauth.battle.net', origin: 'eu' as const },
    { expectedHost: 'oauth.battlenet.com.cn', origin: 'cn' as const },
  ])('getAccessToken uses the $origin OAuth host', async ({ expectedHost, origin }) => {
    const { fetchMock, urls } = createUrlRecordingFetch({
      access_token: 'access',
      expires_in: 3600,
      token_type: 'bearer',
    });
    const client = createClient(fetchMock, { origin });

    await client.getAccessToken();

    expect(new URL(urls[0]!).origin).toBe(`https://${expectedHost}`);
    expect(new URL(urls[0]!).pathname).toBe('/token');
  });

  test('getAccessToken honors a per-call origin override', async () => {
    const { fetchMock, urls } = createUrlRecordingFetch({
      access_token: 'access',
      expires_in: 3600,
      token_type: 'bearer',
    });
    const client = createClient(fetchMock, { origin: 'eu' });

    await client.getAccessToken({ origin: 'cn' });

    expect(new URL(urls[0]!).origin).toBe('https://oauth.battlenet.com.cn');
  });

  test.each([
    { expectedHost: 'oauth.battle.net', origin: 'eu' as const },
    { expectedHost: 'oauth.battlenet.com.cn', origin: 'cn' as const },
  ])('validateAccessToken uses the $origin OAuth host', async ({ expectedHost, origin }) => {
    const { fetchMock, urls } = createUrlRecordingFetch({ client_id: 'key' });
    const client = createClient(fetchMock, { origin });

    await client.validateAccessToken({ token: 'access' });

    expect(new URL(urls[0]!).origin).toBe(`https://${expectedHost}`);
    expect(new URL(urls[0]!).pathname).toBe('/check_token');
  });
});
