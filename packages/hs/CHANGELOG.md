# @blizzard-api/hs

## 3.2.11

### Patch Changes

- 17a011e: Preserve zero-valued Hearthstone card search filters
- Updated dependencies [9d7fd16]
- Updated dependencies [0adbd05]
  - @blizzard-api/core@4.6.0

## 3.2.10

### Patch Changes

- Updated dependencies [559423d]
  - @blizzard-api/core@4.5.3

## 3.2.9

### Patch Changes

- 1b75d53: Add bannedFromSideboard and touristClassId as optional responses for fetching one card

## 3.2.8

### Patch Changes

- 651b13a: Update readme

## 3.2.7

### Patch Changes

- 688edf6: Encode path parameters in endpoint helpers
- Updated dependencies [7f3ed8d]
  - @blizzard-api/core@4.5.2

## 3.2.6

### Patch Changes

- Updated dependencies [5fec0a6]
- Updated dependencies [972f552]
  - @blizzard-api/core@4.5.1

## 3.2.5

### Patch Changes

- 591d7a1: Use more types from the core package

## 3.2.4

### Patch Changes

- Updated dependencies [3cc790b]
- Updated dependencies [a040035]
  - @blizzard-api/core@4.5.0

## 3.2.3

### Patch Changes

- 4bf0d2d: Add runeCost as part of single card fetch response
- Updated dependencies [b7659c2]
  - @blizzard-api/core@4.4.0

## 3.2.2

### Patch Changes

- Updated dependencies [57c526b]
  - @blizzard-api/core@4.3.0

## 3.2.1

### Patch Changes

- Updated dependencies [061384d]
  - @blizzard-api/core@4.2.0

## 3.2.0

### Minor Changes

- 58622e9: Add factionId as a type to the response when fetching one card
- 4168a41: Add bannedFromSideboard, factionId, runeCost, sideboard and touristClassId fields to card search responses

### Patch Changes

- Updated dependencies [c8bde40]
  - @blizzard-api/core@4.1.3

## 3.1.2

### Patch Changes

- 0342aa1: Add the undocumented parameter used for sideboard cards for cards like Zilliax Deluxe 3000 and E.T.C., Band Manager.

## 3.1.1

### Patch Changes

- Updated dependencies [d65a67e]
  - @blizzard-api/core@4.1.2

## 3.1.0

### Minor Changes

- 77a1f70: A large increase of possible metadata responses
- 4a3bb58: Add multiTypeIds to some deck and card responses
- ae6f3ad: Further improve Decks responses
- 77a1f70: Allow for numbers to be passed into fetchOneCardBack as the id
- 77a1f70: Allow for numbers to be passed in as the hero in getDeck
- 77a1f70: Expand amount of types that can be passed into specificMetadata
- 77a1f70: Improve search and search response for cards

### Patch Changes

- 3e3d29f: Mark package as not having any side effects to improve tree shakeability
- Updated dependencies [3e3d29f]
  - @blizzard-api/core@4.1.1

## 3.0.1

### Patch Changes

- Updated dependencies [83c3763]
  - @blizzard-api/core@4.1.0

## 3.0.0

### Major Changes

- 100c1e8: Add support for node v26 and drop support for node v25.
- 4dac137: Drop support for node v20 as it is EOL

### Minor Changes

- 02eafb0: Improve treeshaking by allowing subpath imports (e.g. `@blizzard-api/hs/decks`)

### Patch Changes

- Updated dependencies [100c1e8]
- Updated dependencies [cc9dd15]
- Updated dependencies [4dac137]
  - @blizzard-api/core@4.0.0

## 2.0.2

### Patch Changes

- Updated dependencies [5a8ae86]
  - @blizzard-api/core@3.0.2

## 2.0.1

### Patch Changes

- 6ae45c4: Re-rerelease for provenance
- Updated dependencies [6ae45c4]
  - @blizzard-api/core@3.0.1

## 2.0.0

### Major Changes

- 71fd204: Update minimum node version to ^20.19.0 || ^22.13.0 || >=24
- 98cbf93: Moved a series of base parameters and generic types/interfaces into @blizzard-api/core to better share types between packages. If you can't access a type or interface anymore, it should now be available in @blizzard-api/core.

### Patch Changes

- Updated dependencies [06b75d9]
- Updated dependencies [7734fe9]
- Updated dependencies [71fd204]
- Updated dependencies [98cbf93]
  - @blizzard-api/core@3.0.0

## 1.0.5

### Patch Changes

- Updated dependencies [eea4060]
  - @blizzard-api/core@2.1.1

## 1.0.4

### Patch Changes

- Updated dependencies [3faeb2c]
  - @blizzard-api/core@2.1.0

## 1.0.3

### Patch Changes

- e79b26f: Prefer default export rather than named syntax for the game flavours

## 1.0.2

### Patch Changes

- 9b4245b: Improve JSDoc for a large amount of interfaces, types or functions
- Updated dependencies [9b4245b]
  - @blizzard-api/core@2.0.2

## 1.0.1

### Patch Changes

- 36584d8: Sort types, functions and more - has no impact on consumers of the library
- Updated dependencies [36584d8]
  - @blizzard-api/core@2.0.1

## 1.0.0

### Major Changes

- 2d2e2c1: This package now ships with ESM-only. If you need ESM and CJS you can use the previous major release that was a dual-release. Node v22 also ships with native interoperability between the two that you can utilise

### Minor Changes

- 443e856: Broaden the allowed node versions

### Patch Changes

- Updated dependencies [443e856]
- Updated dependencies [2d2e2c1]
  - @blizzard-api/core@2.0.0

## 0.1.1

### Patch Changes

- d414f3e: Adjust exports in game packages to not be duplicated

## 0.1.0

### Minor Changes

- 2e59a69: Initial release of @blizzard-api/hs
