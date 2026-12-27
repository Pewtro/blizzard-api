# @blizzard-api/classic-wow

## 4.5.0

### Minor Changes

- d792ca1: Add faction as a possible requirement for equipping an item
- dfaeb1e: Properly lower-case various slugs passed into the final API path
- 1e382b2: Add reputation as a possible equipped item requirement
- 549d4e1: Add skill, usually profession, as an optionial requirement to equip an item
- f94cdb4: Add second_item and second_item_modified_appearance_id to transmog for character equipment

### Patch Changes

- bd2522a: Mark item spell descriptions as nullable
- e131045: Mark item names in a set as nullable
- ded36b1: Mark item and item_set names as nullable
- 4b9d10e: Mark binding as optional for an equipped item
- 0c1ab60: Make level optional for equipped item requirements
- df74f0b: Mark power_type name in character statistics as optional
- 867307c: Mark reward_item from an achievement as having nullable names
- fddd35a: Mark source_item for enchantments as having nullable names
- Updated dependencies [9d7fd16]
- Updated dependencies [0adbd05]
  - @blizzard-api/core@4.6.0

## 4.4.0

### Minor Changes

- e147d09: Add reputations as a part of character profile summaries

### Patch Changes

- 1097594: Mark auctions as optional

## 4.3.11

### Patch Changes

- 769cfa6: Mark prerequisite_achievement name as nullable for achievements
- e4e0325: Mark next_achievement name as nullable for achievements
- Updated dependencies [559423d]
  - @blizzard-api/core@4.5.3

## 4.3.10

### Patch Changes

- a48c8c5: Mark name for creature types as nullable

## 4.3.9

### Patch Changes

- 8357f77: Mark creature type name as nullable

## 4.3.8

### Patch Changes

- ac9c646: Mark reward_description from achievements as nullable

## 4.3.7

### Patch Changes

- b2165d1: Mark verbose_name for item sub class as nullable
- 7706465: Mark power_type name for playable specializations as optional

## 4.3.6

### Patch Changes

- 1e31801: Mark achievement category parent_category nullable

## 4.3.5

### Patch Changes

- 39c9a8e: Mark power type name as nullable
- d809cdd: Mark auction as optional for the connect realm auctions
- a229f4c: Mark creature family name as nullable
- e924fa6: Mark achievement category subcategory names nullable

## 4.3.4

### Patch Changes

- cedf886: Correct jsdoc namespace links
- 651b13a: Update readme

## 4.3.3

### Patch Changes

- 688edf6: Encode path parameters in endpoint helpers
- Updated dependencies [7f3ed8d]
  - @blizzard-api/core@4.5.2

## 4.3.2

### Patch Changes

- Updated dependencies [5fec0a6]
- Updated dependencies [972f552]
  - @blizzard-api/core@4.5.1

## 4.3.1

### Patch Changes

- 57cbf6f: Mark various names as nullable
- 591d7a1: Use more types from the core package

## 4.3.0

### Minor Changes

- e2db51a: Add achievement, auction, mythic keystone (challenge mode), playable specialization, PvP, token, character PvP bracket, and reputation endpoints.

### Patch Changes

- a040035: Share the World of Warcraft character, guild, and account profile base paths from `@blizzard-api/core`.

  `wowCharacterBasePath` now includes a leading slash so it matches the other WoW base path constants. The client accepts both forms, so existing requests are unaffected.

- 62ad232: Use more shared types from core
- Updated dependencies [3cc790b]
- Updated dependencies [a040035]
  - @blizzard-api/core@4.5.0

## 4.2.2

### Patch Changes

- df0d278: Mark item_class in ItemSubClassResponse as nullable
- bf9fbf2: Mark name in ItemClassResponse as nullable
- a834d7d: Mark a series of name as nullable
- 9f63aed: Add OFFLINE as a realm population option
- f83e8db: Mark a realm name as nullable
- Updated dependencies [b7659c2]
  - @blizzard-api/core@4.4.0

## 4.2.1

### Patch Changes

- Updated dependencies [57c526b]
  - @blizzard-api/core@4.3.0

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

### Patch Changes

- Updated dependencies [061384d]
  - @blizzard-api/core@4.2.0

## 4.1.4

### Patch Changes

- cd42116: Use core exported paths for some endpoints

## 4.1.3

### Patch Changes

- 95c8733: Mark class and additional_power_types names as nullable
- c2d0ce9: Update power type index to have a nullable name
- d5e9389: Mark spell tooltip in character specializations as having nullable descriptions and spell names
- 8951690: Mark item_classes as having a nullable name
- c360101: Mark playable race names as nullable in playable class responses
- 429db21: Mark creature family as having nullable names
- 013c8af: Allow unique_equipped to be any string to account for other locales
- 1d5609f: Mark playable_classes and racial_spells as having nullable names in the playable race response
- ca79f1e: Mark the playable races index as having a nullable name
- a42633d: Mark a playable race name as nullable
- e6b7830: Mark hunter pet creature as having a nullable name
- Updated dependencies [c8bde40]
  - @blizzard-api/core@4.1.3

## 4.1.2

### Patch Changes

- 101b694: Change realm category to simple string as it sometimes has locale specific categories

## 4.1.1

### Patch Changes

- 99b6d66: Align character-specialization export with the wow path called character-specializations

## 4.1.0

### Minor Changes

- e8d522d: Update ItemClassResponse and ItemSubclassResponse to match new returns from the API

## 4.0.5

### Patch Changes

- Updated dependencies [d65a67e]
  - @blizzard-api/core@4.1.2

## 4.0.4

### Patch Changes

- da60607: Let the criteria key of achievement and journal responses infinitely loop itself to avoid having to manually guess how many layers Blizzard will add
- 3e3d29f: Mark package as not having any side effects to improve tree shakeability
- Updated dependencies [3e3d29f]
  - @blizzard-api/core@4.1.1

## 4.0.3

### Patch Changes

- 9a1c90b: Rename ItemSubClass* variants to ItemSubclass* to match Blizzard's naming scheme.

## 4.0.2

### Minor Changes

- 577f37c: Add season_end_timestamp to pvp season response

## 4.0.1

### Patch Changes

- Updated dependencies [83c3763]
  - @blizzard-api/core@4.1.0

## 4.0.0

### Major Changes

- 100c1e8: Add support for node v26 and drop support for node v25.
- 4dac137: Drop support for node v20 as it is EOL

### Minor Changes

- 6620c0b: Add faction property to characters in the guild roster response
- f60c949: Update various responses from the Item API
- 707158b: Correct the type for realm search responses to have an object of localized names in the type property and to have sometimes missing names for certain localizations
- 26fe484: Improve treeshaking by allowing subpath imports (e.g. `@blizzard-api/classic-wow/guild`)

### Patch Changes

- c9a2300: Mark season_name from PvP Season API as sometimes returning null
- b4deb91: Mark item_subclasses in Item Class API as optional as it does not exist for the WoW Token item
- Updated dependencies [100c1e8]
- Updated dependencies [cc9dd15]
- Updated dependencies [4dac137]
  - @blizzard-api/core@4.0.0

## 3.0.5

### Patch Changes

- 9f80a2d: Make guild optional on character profile summary

## 3.0.4

### Patch Changes

- 7778162: Update realm status to be string to match different locales
- 22e701f: Update cast_time in spell tooltips for specialization summary to be strings to match different locales
- Updated dependencies [5a8ae86]
  - @blizzard-api/core@3.0.2

## 3.0.3

### Patch Changes

- edc3fb7: Assets in media search are optional

## 3.0.2

### Patch Changes

- 4e62e8f: Make item set effect is_active optional

## 3.0.1

### Patch Changes

- 6ae45c4: Re-rerelease for provenance
- Updated dependencies [6ae45c4]
  - @blizzard-api/core@3.0.1

## 3.0.0

### Major Changes

- 7734fe9: Many types have had keys added, removed, made nullable or otherwise edited to better reflect the possible return values of the API. This update is the largest pass of all the response types since the library was first published.
- 71fd204: Update minimum node version to ^20.19.0 || ^22.13.0 || >=24
- 98cbf93: Moved a series of base parameters and generic types/interfaces into @blizzard-api/core to better share types between packages. If you can't access a type or interface anymore, it should now be available in @blizzard-api/core.

### Minor Changes

- 06b75d9: Introduce new types for search results for various WoW APIs

### Patch Changes

- Updated dependencies [06b75d9]
- Updated dependencies [7734fe9]
- Updated dependencies [71fd204]
- Updated dependencies [98cbf93]
  - @blizzard-api/core@3.0.0

## 2.1.3

### Patch Changes

- Updated dependencies [eea4060]
  - @blizzard-api/core@2.1.1

## 2.1.2

### Patch Changes

- db2b56f: Remove stray console.log from guildAchievements

## 2.1.1

### Patch Changes

- 40fea58: Add is_ghost and is_self_found as optional boolean values for Character Profile Summary API in classic wow.

  These values are only be present on Hardcore characters.

## 2.1.0

### Minor Changes

- ce41414: Add a bunch of profile APIs, this includes:
  - Character Achievements
  - Character Equipment
  - Character Hunter Pets
  - Character Media
  - Character Profile
  - Character Specialization
  - Character Statistics

- ce41414: Add Guild related APIs

### Patch Changes

- Updated dependencies [3faeb2c]
  - @blizzard-api/core@2.1.0

## 2.0.3

### Patch Changes

- e79b26f: Prefer default export rather than named syntax for the game flavours

## 2.0.2

### Patch Changes

- 9b4245b: Improve JSDoc for a large amount of interfaces, types or functions
- Updated dependencies [9b4245b]
  - @blizzard-api/core@2.0.2

## 2.0.1

### Patch Changes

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

## 1.1.7

### Patch Changes

- d414f3e: Adjust exports in game packages to not be duplicated

## 1.1.6

### Patch Changes

- Updated dependencies [6587647]
  - @blizzard-api/core@1.2.1

## 1.1.5

### Patch Changes

- Updated dependencies [23c193f]
  - @blizzard-api/core@1.2.0

## 1.1.4

### Patch Changes

- Updated dependencies [3330b07]
  - @blizzard-api/core@1.1.2

## 1.1.3

### Patch Changes

- 0fb2bed: Add default exports and improve the README documentation slightly

## 1.1.2

### Patch Changes

- e45ef2a: Improve dual publishing of cjs and esm, as well as improve treeshaking through tsup
- e18d2b9: Sort exported types alphabetically for a better overview
- Updated dependencies [e45ef2a]
- Updated dependencies [e18d2b9]
  - @blizzard-api/core@1.1.1

## 1.1.1

### Patch Changes

- Updated dependencies [cfdc20b]
  - @blizzard-api/core@1.1.0

## 1.1.0

### Minor Changes

- e4c8e16: Additionally export functionality from the root rather than only from the named wow/classicWow export

## 1.0.0

### Major Changes

- a93793a: Release 1.0.0

### Patch Changes

- Updated dependencies [a93793a]
  - @blizzard-api/core@1.0.0

## 0.1.0

### Minor Changes

- c124c2a: Add remaining endpoints, resources and known types

### Patch Changes

- 013fe27: Add resources and types for auction house and connected realm APIs
- Updated dependencies [4cfce23]
  - @blizzard-api/core@0.1.2
