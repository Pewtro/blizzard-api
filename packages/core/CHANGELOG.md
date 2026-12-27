# @blizzard-api/core

## 4.6.0

### Minor Changes

- 9d7fd16: Add a non-neutral faction interface for usability in World of Warcraft game packages
- 0adbd05: Allow mapped Blizzard locales to be used with any API origin.

## 4.5.3

### Patch Changes

- 559423d: Add slug as optional string to character interface

## 4.5.2

### Patch Changes

- 7f3ed8d: Don't throw on unsupported locales for the client

## 4.5.1

### Patch Changes

- 5fec0a6: Align supported locale options with locales that return usable localized data.
- 972f552: Allow protected profile endpoint helpers to omit a resource token when using a user-scoped client.

## 4.5.0

### Minor Changes

- 3cc790b: Add some types for use in game packages that are duplicated often
- a040035: Share the World of Warcraft character, guild, and account profile base paths from `@blizzard-api/core`.

  `wowCharacterBasePath` now includes a leading slash so it matches the other WoW base path constants. The client accepts both forms, so existing requests are unaffected.

## 4.4.0

### Minor Changes

- b7659c2: Add the `profile-forever` namespace

## 4.3.0

### Minor Changes

- 57c526b: Adds a new `@blizzard-api/wow-forever` package with helpers and response types for the `World of Warcraft: Forever` API.

## 4.2.0

### Minor Changes

- 061384d: Add support for the Burning Crusade Classic (Anniversary) namespaces

  Blizzard has added the `classicann` namespace, which is used by the Burning Crusade Classic (Anniversary) version of World of Warcraft.

  `@blizzard-api/core` now exposes the `classicann` namespaces through `BlizzardNamespaces`, alongside the new `StaticClassicNamespaces`, `DynamicClassicNamespaces` and `ProfileClassicNamespaces` types, which are used by the classic endpoints to describe the namespaces they support.

  `@blizzard-api/classic-wow` now accepts the `static-classicann`, `dynamic-classicann` and `profile-classicann` namespaces on every endpoint that the Blizzard API supports them on. The character achievements endpoints are the exception, as the API does not expose character achievements for the anniversary version.

  Alongside the new namespaces, the following response types have been corrected:

  - `characterProfileStatus` now returns a `CharacterProfileStatusResponse` for every classic namespace, instead of `never`.
  - `guildAchievements` returns a `GuildAchievementsClassicEraResponse` for the anniversary namespace, as the API only returns the guild itself for it.
  - `CharacterProfileSummaryResponse.active_spec` is now optional, as the classic era and anniversary versions do not have talent trees.
  - The localized names of an item search result are now optional, as the API does not return every locale for the anniversary version.

## 4.1.3

### Patch Changes

- c8bde40: Mark a realm as having a nullable name

## 4.1.2

### Patch Changes

- d65a67e: Add NullishNameId as an alternative to NameId

## 4.1.1

### Patch Changes

- 3e3d29f: Mark package as not having any side effects to improve tree shakeability

## 4.1.0

### Minor Changes

- 83c3763: Add a NonNeutralFactions type which is a subset of Factions - simply excluding the NEUTRAL faction to indicate character factions at max level participating in raid, mythic+ or other end-game systems

## 4.0.0

### Major Changes

- 100c1e8: Add support for node v26 and drop support for node v25.
- 4dac137: Drop support for node v20 as it is EOL

### Patch Changes

- cc9dd15: Remove ResourceResponse type as ResourceResponse<T> was equivalent to Promise<T>

## 3.0.2

### Patch Changes

- 5a8ae86: Add a version of NameIdKey type that has a name that can be null

## 3.0.1

### Patch Changes

- 6ae45c4: Re-rerelease for provenance

## 3.0.0

### Major Changes

- 7734fe9: Many types have had keys added, removed, made nullable or otherwise edited to better reflect the possible return values of the API. This update is the largest pass of all the response types since the library was first published.
- 71fd204: Update minimum node version to ^20.19.0 || ^22.13.0 || >=24

### Minor Changes

- 06b75d9: Introduce new types for search results for various WoW APIs
- 98cbf93: Add a series of base parameters that can be used when dealing with Blizzard API. These are used throughout the game packages.

## 2.1.1

### Patch Changes

- eea4060: Update the default type of SearchOptions in Resource to Record<string, unknown> as opposed to Record<string, never>

## 2.1.0

### Minor Changes

- 3faeb2c: Add profile-classic1x and profile-classic to BlizzardNamespaces

## 2.0.2

### Patch Changes

- 9b4245b: Improve JSDoc for a large amount of interfaces, types or functions

## 2.0.1

### Patch Changes

- 36584d8: Sort types, functions and more - has no impact on consumers of the library

## 2.0.0

### Major Changes

- 2d2e2c1: This package now ships with ESM-only. If you need ESM and CJS you can use the previous major release that was a dual-release. Node v22 also ships with native interoperability between the two that you can utilise

### Minor Changes

- 443e856: Broaden the allowed node versions

## 1.2.1

### Patch Changes

- 6587647: Explicitly export namespace, resource and search types as types

## 1.2.0

### Minor Changes

- 23c193f: Add ProtectedResource type that is meant to be used as a helper to reduce generics passed along to Resource

## 1.1.2

### Patch Changes

- 3330b07: Rename internal locales to \_regionLocaleMap to better indicate it's a private value used internally and give it a more fitting name

## 1.1.1

### Patch Changes

- e45ef2a: Improve dual publishing of cjs and esm, as well as improve treeshaking through tsup
- e18d2b9: Sort exported types alphabetically for a better overview

## 1.1.0

### Minor Changes

- cfdc20b: Add support for chinese variant of the APIs

## 1.0.0

### Major Changes

- a93793a: Release 1.0.0

## 0.1.2

### Patch Changes

- 4cfce23: Add nullable boolean resultCountCapped to the base SearchResponse value which will reflect in all search resources

## 0.1.1

### Patch Changes

- f81101e: Add JSDoc comments on types, interfaces and functions
- 6210223: Update compatible node versions to include v22

## 0.1.0

### Minor Changes

- 884b180: Add search options to the core library

## 0.0.9

### Patch Changes

- 83ce05c: Rename getEndpoint to getBlizzardApi to better indicate it's purpose

## 0.0.8

### Patch Changes

- 31485bc: Add \_responseType as an internal type used for inference

## 0.0.7

### Patch Changes

- 9c3e6bf: Export more functions and types

## 0.0.6

### Patch Changes

- 10b71a6: Add parameters type to Resource for use when defining optional parameters within each flavour
- 0ddc74e: Remove sea origin as it is no longer present in the blizzard API

## 0.0.5

### Patch Changes

- 7388a3b: Cleanup types, remove unused types and enable marking a Resource as protected

## 0.0.4

### Patch Changes

- 3d9b073: Update Resource type to better represent usage across the library

## 0.0.3

### Patch Changes

- 06dc41d: Update @blizzard-ap/core with better types and remove some unused ones

## 0.0.2

### Patch Changes

- 00c0830: Add BlizzardNamespaces, ClientOptions, Resource, ResourceResponse, ResourceOptions, ResourceInterface,ProtectedResourceOptions and ProtectedResourceInterface exports.

## 0.0.1

### Patch Changes

- 11fc22d: Initial release of @blizzard-api/core so that other libraries can depend on it.
