import type { Origins, SupportedLocales } from '@blizzard-api/core';
import type { Options as KyOptionsFromKy } from 'ky';

/** Ky options with the familiar `retry: false` shorthand supported by this client. */
export type KyOptions = Omit<KyOptionsFromKy, 'retry'> & {
  retry?: false | KyOptionsFromKy['retry'];
};

/**
 * An access token response from the Blizzard API.
 * @see https://develop.battle.net/documentation/guides/using-oauth
 * @see https://develop.battle.net/documentation/guides/using-oauth/client-credentials-flow
 * @example
 * const response: AccessToken = {
 *  access_token: 'access-token',
 *  token_type: 'bearer',
 *  expires_in: 86399,
 *  sub: 'client-id',
 * };
 */
export interface AccessToken {
  access_token: string; // The access token.
  expires_in: number; // The time in seconds until the token expires.
  sub?: string; // The subject (unique user identifier) of the token.
  token_type: 'bearer'; // The type of token.
}

/**
 * An access token request.
 * @see https://develop.battle.net/documentation/guides/using-oauth/client-credentials-flow
 * @example
 * const request: AccessTokenRequestArguments = {
 *  origin: 'eu',
 *  key: 'client',
 *  secret: 'secret'
 * };
 */
export interface AccessTokenRequestArguments {
  key?: string; // The client ID.
  origin?: Origins; // The region to request the access token from.
  secret?: string; // The client secret.
}

/**
 * A client configuration object.
 * @example
 * const options: ClientOptions = {
 *  key: 'client',
 *  kyOptions: { ... },
 *  secret: 'secret',
 *  origin: 'eu',
 *  locale: 'en_GB',
 *  token: 'access'
 * };
 */
interface SharedClientOptions {
  key: string; // The client ID.
  kyOptions?: KyOptions; // The options to pass to the ky client.
  maxAttempts?: number; // The total number of attempts for a request, including the initial one.
  retryOnRateLimit?: boolean; // Retry requests automatically after 429 rate-limit responses. Overrides `kyOptions.retry`.
  secret: string; // The client secret.
  token?: string; // The access token.
}

/**
 * Client configuration with locale suggestions from the region-locale map.
 */
export type ClientOptions = SharedClientOptions & { locale?: SupportedLocales; origin: Origins };

/**
 * Per-request overrides with locale suggestions from the region-locale map.
 */
export type ClientOptionsOverrides = Partial<ClientOptions>;

/**
 * Validate an access token.
 * @see https://develop.battle.net/documentation/guides/using-oauth/client-credentials-flow
 * @example
 * const request: ValidateAccessTokenArguments = {
 *  origin: 'eu',
 *  token: 'access'
 * };
 */
export interface ValidateAccessTokenArguments {
  origin?: Origins; // The region to validate the access token from.
  token?: string; // The access token to validate.
}

/**
 * A response from validating an access token.
 * @see https://develop.battle.net/documentation/guides/using-oauth/client-credentials-flow
 * @example
 * const response: ValidateAccessTokenResponse = {
 *  scope: ['wow.profile'],
 *  account_authorities: [],
 *  exp: 1617000000,
 *  client_authorities: [],
 *  authorities: ['wow.profile'],
 *  client_id: 'client'
 * };
 */
export interface ValidateAccessTokenResponse {
  account_authorities: Array<unknown>; // The account authorities.
  authorities: Array<string>; // The authorities.
  client_authorities: Array<unknown>; // The client authorities.
  client_id: string; // The client ID.
  exp: number; // The expiration time of the token.
  scope: Array<string>; // The scope of the token.
}
