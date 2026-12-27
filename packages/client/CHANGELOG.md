# @blizzard-api/client

## 5.6.0

### Minor Changes

- 0adbd05: Allow mapped Blizzard locales to be used with any API origin.

### Patch Changes

- b39bd13: Await asynchronous token refresh callbacks.
- 030603a: Preserve per-request headers when building requests.
- be63ea3: Respect resource locales when building request parameters.
- fbdcdb3: Honor Ky's configured JSON parser for API responses.
- 71c7e06: Let per-request tokens override resource tokens.
- 73995e2: Update ky to 2.3.0
- Updated dependencies [9d7fd16]
- Updated dependencies [0adbd05]
  - @blizzard-api/core@4.6.0

## 5.5.9

### Patch Changes

- Updated dependencies [559423d]
  - @blizzard-api/core@4.5.3

## 5.5.8

### Patch Changes

- cedf886: Correct jsdoc namespace links
- 651b13a: Update readme

## 5.5.7

### Patch Changes

- Updated dependencies [7f3ed8d]
  - @blizzard-api/core@4.5.2

## 5.5.6

### Patch Changes

- fae8e70: Respect an explicit `kyOptions.retry: false` setting.
- 041cded: Add `withUserToken` to create a client scoped to a user access token.
- 3a82222: Use the region-appropriate OAuth host and token-check endpoint for China.
- fae8e70: Use the access token on protected resources when sending requests.
- fae8e70: Add a method to cancel automatic token refresh.
- fae8e70: Keep retrying transient errors when rate-limit retries are disabled.
- Updated dependencies [5fec0a6]
- Updated dependencies [972f552]
  - @blizzard-api/core@4.5.1

## 5.5.5

### Patch Changes

- Updated dependencies [3cc790b]
- Updated dependencies [a040035]
  - @blizzard-api/core@4.5.0

## 5.5.4

### Patch Changes

- Updated dependencies [b7659c2]
  - @blizzard-api/core@4.4.0

## 5.5.3

### Patch Changes

- Updated dependencies [57c526b]
  - @blizzard-api/core@4.3.0

## 5.5.2

### Patch Changes

- Updated dependencies [061384d]
  - @blizzard-api/core@4.2.0

## 5.5.1

### Patch Changes

- ae53cb3: Update ky to 2.2.0 and delegate 429 retry handling to ky instead of wrapping every request in a custom retry loop.

  `maxAttempts` previously compounded with ky's own retries, so a request configured with `maxAttempts: 3` sent nine HTTP requests. It now sends exactly three. `retryOnRateLimit: false` also did not stop ky from retrying twice; it now disables retries entirely.

  Retries are now configured through ky, which also means the token endpoints gain the same `Retry-After` and rate limit header handling as the resource endpoints, and `5xx`, network, and timeout failures are retried too. Retry settings passed per request are honoured rather than silently ignored.

  `kyOptions.retry` is merged with the client's defaults instead of replacing them, and `retryOnRateLimit: false` takes precedence over it.

## 5.5.0

### Minor Changes

- 7c42559: Export the BlizzardApiClient class and make scheduled token refreshes resilient

## 5.4.1

### Patch Changes

- Updated dependencies [c8bde40]
  - @blizzard-api/core@4.1.3

## 5.4.0

### Minor Changes

- 906029d: Update ky to 2.1.0

### Patch Changes

- 7015570: Add retry and backoff handling for 429 rate-limit responses from the Blizzard API
- 8c9579b: Fix the client token refresh timing so it refreshes only when the token is actually within the refresh window
- 246215f: Handle empty 200 and 204 responses gracefully in the client request flow
- 23cde75: Guard against missing access tokens before requests are sent
- 5053ad0: Enforce client key, secret, and origin validation consistently across client creation paths

## 5.3.0

### Minor Changes

- abddb6b: Use the new generic oauth endpoint for tokens instead of region specific ones

## 5.2.0

### Minor Changes

- 9c4a121: Moved the default extended timeout to the client instead of per request.
  This lets you override the entire client in one place if you want all requests to have longer/smaller timeout periods.

## 5.1.1

### Patch Changes

- Updated dependencies [d65a67e]
  - @blizzard-api/core@4.1.2

## 5.1.0

### Minor Changes

- d309a75: Default timeout to 15s to accomodate some slower blizzard API endpoints

  This can be overriden with the ky options when creating the client

### Patch Changes

- 3e3d29f: Mark package as not having any side effects to improve tree shakeability
- Updated dependencies [3e3d29f]
  - @blizzard-api/core@4.1.1

## 5.0.0

### Major Changes

- a66c947: Remove the deprecated `headers` parameter from `BlizzardApiClient.getRequestConfig` and `BlizzardApiClient.sendRequest`. Custom headers should now be provided exclusively through `kyOptions.headers` in the client options. This removes a redundant, weakly-typed code path and clarifies header precedence.

  Migration: replace any third-argument `headers` usage with `kyOptions`.

  ```ts
  // Before
  await client.sendRequest(resource, options, { 'X-Custom': 'value' });

  // After
  await client.sendRequest(resource, { ...options, kyOptions: { headers: { 'X-Custom': 'value' } } });
  ```

- d57973a: Mark responses as potentially undefined to better reflect reality of some 200 responses as well as 204 from the Blizzard API

### Minor Changes

- 2b99c0e: Improve token refresh in the client
- 2b99c0e: Improve parameter handling in the client

### Patch Changes

- 962d552: Clarify the internal token-refresh scheduling in `createBlizzardApiClient`. The single ambiguous `getTokenExpiration` helper has been split into two clearly-named functions — `getRefreshDelayFromLifetime` (for the `expires_in` duration returned when requesting a token) and `getRefreshDelayFromExpiry` (for the `exp` absolute timestamp returned when validating a token) — backed by a shared `REFRESH_BUFFER_MS` constant. The repeated `setTimeout`/`unref` logic is now a single `scheduleRefresh` helper. This is an internal refactor with no change to runtime behavior or the public API.

## 4.0.1

### Patch Changes

- Updated dependencies [83c3763]
  - @blizzard-api/core@4.1.0

## 4.0.0

### Major Changes

- bbc9b55: Update ky to v2. This means dropping node 20 support.
- 100c1e8: Add support for node v26 and drop support for node v25.

### Minor Changes

- bbc9b55: Adjust how headers and search parameters are passed along to the request in sendReqest
- 1214671: Return an empty object if the API returns 204 or has a content-length header with 0. This is preparation for ky 2.0 where calling .json() on those would result in an error being thrown.

### Patch Changes

- Updated dependencies [100c1e8]
- Updated dependencies [cc9dd15]
- Updated dependencies [4dac137]
  - @blizzard-api/core@4.0.0

## 3.0.2

### Patch Changes

- Updated dependencies [5a8ae86]
  - @blizzard-api/core@3.0.2

## 3.0.1

### Patch Changes

- 6ae45c4: Re-rerelease for provenance
- Updated dependencies [6ae45c4]
  - @blizzard-api/core@3.0.1

## 3.0.0

### Major Changes

- 71fd204: Update minimum node version to ^20.19.0 || ^22.13.0 || >=24
- ed263a9: Remove the axios compatability layer that resulted in response existing both directly in the response and in the data. If you face errors after this you likely just need to remove accessing data.

### Patch Changes

- 2902fab: Update ky to 1.14.3
- f049890: Update ky to 1.14.2
- 8ef0c64: Update ky to 1.14.1
- Updated dependencies [06b75d9]
- Updated dependencies [7734fe9]
- Updated dependencies [71fd204]
- Updated dependencies [98cbf93]
  - @blizzard-api/core@3.0.0

## 2.3.3

### Patch Changes

- d9a6b06: Update ky to 1.14.0

## 2.3.2

### Patch Changes

- 8a88a33: Update ky to 1.13.0

## 2.3.1

### Patch Changes

- d1513c8: Update ky to 1.12.0

## 2.3.0

### Minor Changes

- 15cea7b: Update ky to 1.11.0 to fix some node.js hang issues - see the changelog [here](https://github.com/sindresorhus/ky/releases/tag/v1.11.0).

## 2.2.2

### Patch Changes

- 30bcb8e: Update ky to 1.10.0
- 242e18d: Update ky to 1.9.0

## 2.2.1

### Patch Changes

- e583dd9: Update ky to 1.8.2 fixing an issue in older versions of Safari

## 2.2.0

### Minor Changes

- 8dc484a: Add support for passing custom options to the clients internal ky instance both when calling createBlizzardApiClient or when calling sendRequest exposed through the client. This deprecates the old headers parameter on getRequestConfig and sendRequest as it can instead be passed through the options.kyOptions parameter. The old headers parameter will be removed in the next major version.
  This change allows for more flexibility and customization of the requests made by the client, as users can now pass any options supported by ky, such as timeout, hooks, and retry options.
- 8dc484a: Remove the unnecessary IBlizzardApiClient interface that only held partial information about the functions implemented in the BlizzardApiClient class

### Patch Changes

- a96da45: Fix a rare intermittent issue where the client would think the body had already been consumed
- Updated dependencies [eea4060]
  - @blizzard-api/core@2.1.1

## 2.1.3

### Patch Changes

- 08da205: Update ky to 1.8.1

## 2.1.2

### Patch Changes

- ff46adf: Update ky to 1.8.0 fixing a few memory leaks caused by shared abort signals and for cloning the body for retry

## 2.1.1

### Patch Changes

- Updated dependencies [3faeb2c]
  - @blizzard-api/core@2.1.0

## 2.1.0

### Minor Changes

- 2b2dd6f: Replace axios with ky that uses native Fetch under the hood.

  This means that response bodies should no longer be accessed through `data` property, but they are instead directly available. For the remainder of v2, the `data` property will exist for backwards compatability, but `data` has been marked as depreacted.

## 2.0.3

### Patch Changes

- 9b4245b: Improve JSDoc for a large amount of interfaces, types or functions
- Updated dependencies [9b4245b]
  - @blizzard-api/core@2.0.2

## 2.0.2

### Patch Changes

- 6f509f3: Update axios to 1.7.9

## 2.0.1

### Patch Changes

- b27c9e9: Update axios to 1.7.8
- 36584d8: Sort types, functions and more - has no impact on consumers of the library
- Updated dependencies [36584d8]
  - @blizzard-api/core@2.0.1

## 2.0.0

### Major Changes

- 2d2e2c1: This package now ships with ESM-only. If you need ESM and CJS you can use the previous major release that was a dual-release. Node v22 also ships with native interoperability between the two that you can utilise

### Minor Changes

- 443e856: Broaden the allowed node versions

### Patch Changes

- Updated dependencies [443e856]
- Updated dependencies [2d2e2c1]
  - @blizzard-api/core@2.0.0

## 1.0.10

### Patch Changes

- c03c028: Export client types explicitly as types
- Updated dependencies [6587647]
  - @blizzard-api/core@1.2.1

## 1.0.9

### Patch Changes

- 2e0d6aa: Fix an issue where Electron would override global setTimeout that didn't have access to unref

## 1.0.8

### Patch Changes

- d8e196a: Update axios to 1.7.7
- c067788: Update axios to 1.7.5

## 1.0.7

### Patch Changes

- 56a9978: Update axios to 1.7.4 to address [CVE-2024-39338](https://github.com/advisories/GHSA-8hc4-vh64-cxmj).

## 1.0.6

### Patch Changes

- Updated dependencies [23c193f]
  - @blizzard-api/core@1.2.0

## 1.0.5

### Patch Changes

- 7f3b196: Update axios to 1.7.3
- Updated dependencies [3330b07]
  - @blizzard-api/core@1.1.2

## 1.0.4

### Patch Changes

- 0fb2bed: Add default exports and improve the README documentation slightly

## 1.0.3

### Patch Changes

- e45ef2a: Improve dual publishing of cjs and esm, as well as improve treeshaking through tsup
- e18d2b9: Sort exported types alphabetically for a better overview
- Updated dependencies [e45ef2a]
- Updated dependencies [e18d2b9]
  - @blizzard-api/core@1.1.1

## 1.0.2

### Patch Changes

- 3fd4327: Update axios to 1.7.2

## 1.0.1

### Patch Changes

- Updated dependencies [cfdc20b]
  - @blizzard-api/core@1.1.0

## 1.0.0

### Major Changes

- a93793a: Release 1.0.0

### Patch Changes

- Updated dependencies [a93793a]
  - @blizzard-api/core@1.0.0

## 0.2.4

### Patch Changes

- Updated dependencies [4cfce23]
  - @blizzard-api/core@0.1.2

## 0.2.3

### Patch Changes

- 40fc42f: Add JSDoc comments on types, interfaces, classes and functions
- 6210223: Update compatible node versions to include v22
- Updated dependencies [f81101e]
- Updated dependencies [6210223]
  - @blizzard-api/core@0.1.1

## 0.2.2

### Patch Changes

- 738d078: Invert how the sendRequest function throws errors to make it a bit easier to read

## 0.2.1

### Patch Changes

- cd9546b: Improve error handling of the sendRequest method of the client

## 0.2.0

### Minor Changes

- af3ffd4: Upgrade client to consume new resource from core and add new tests for searchable endpoints

### Patch Changes

- Updated dependencies [884b180]
  - @blizzard-api/core@0.1.0

## 0.1.0

### Minor Changes

- f169758: Replaced how to create a client.
  The new way is to call `createBlizzardApiClient` which returns a promisified client. This has built in token refresh functionality. If you want to do something additional on every token refresh you can pass in a second parameter to `createBlizzardApiClient` with the desired functionality. If you want to opt out of automated token refresh, you can pass in `false` as the second parameter instead.

## 0.0.9

### Patch Changes

- 3b8d33d: Rename getEndpoint to the new getBlizzardApi from core
- Updated dependencies [83ce05c]
  - @blizzard-api/core@0.0.9

## 0.0.8

### Patch Changes

- Updated dependencies [31485bc]
  - @blizzard-api/core@0.0.8

## 0.0.7

### Patch Changes

- Updated dependencies [9c3e6bf]
  - @blizzard-api/core@0.0.7

## 0.0.6

### Patch Changes

- 8340154: Add a few more tests to the client for newly added wow endpoints
- e9742a6: Add resource parameters to the api call by default
- Updated dependencies [10b71a6]
- Updated dependencies [0ddc74e]
  - @blizzard-api/core@0.0.6

## 0.0.5

### Patch Changes

- 3d23667: Update types in client after updates in core, and expose the types
- Updated dependencies [7388a3b]
  - @blizzard-api/core@0.0.5

## 0.0.4

### Patch Changes

- 8815648: Update client using new package versions
- Updated dependencies [3d9b073]
  - @blizzard-api/core@0.0.4

## 0.0.3

### Patch Changes

- 2d6dbeb: Improve client functionality and dogfood @blizzard-api/wow
- Updated dependencies [06dc41d]
  - @blizzard-api/core@0.0.3

## 0.0.2

### Patch Changes

- Updated dependencies [00c0830]
  - @blizzard-api/core@0.0.2

## 0.0.1

### Patch Changes

- Updated dependencies [11fc22d]
  - @blizzard-api/core@0.0.1
