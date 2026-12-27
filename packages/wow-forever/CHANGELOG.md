# @blizzard-api/wow-forever

## 0.5.0

### Minor Changes

- 9ab524e: Add optional charges to equipped items
- dfaeb1e: Properly lower-case various slugs passed into the final API path
- 5801b2a: Add reputation as a potential requirement for an item
- cacea9c: Add optional item_starts_quest to equipped items

### Patch Changes

- bd2522a: Mark item spell descriptions as nullable
- e6a6c17: Mark world_map in pvp_map_statistics as having nullable names
- da274b4: Mark a character specialization as having nullable names
- 5c83911: Mark some primary profession specializations as only having a name
- bd850b3: Mark quests as optional for completed quests
- 9373f43: Mark reputation name under equipped item requirements as nullable
- 2e383b4: Mark primary and secondary professions as optional in profession summary
- bd850b3: Mark in_progress as optional for quests
- a79f83d: Mark journal spell names as nullable
- b73052b: Update character equipment with enchant charges, level for equipped items, is_hidden property and nullable names
- fdc3306: Mark a bunch of statistics as optional as they might not exist on very low level characters
- Updated dependencies [9d7fd16]
- Updated dependencies [0adbd05]
  - @blizzard-api/core@4.6.0

## 0.4.0

### Minor Changes

- 306059b: Add pvp_map_statistics to character pvp summary

### Patch Changes

- 36f1ce8: Mark character appearance guild crest RGBA values as optional.
- a091263: Mark character profession specialization data as optional.
- 4d2e5bf: Mark variable character equipment fields as optional.

## 0.3.12

### Patch Changes

- Updated dependencies [559423d]
  - @blizzard-api/core@4.5.3

## 0.3.11

### Patch Changes

- 4a71e62: Mark trade_skill_spell name in quest rewards nullable
- 50570f5: Add active_title as a property on character titles summary

## 0.3.10

### Patch Changes

- a052377: Add level to character profile summary
- f6a1515: Mark average_item_level as optional for character profiles and remove level from items
- 7049e65: Remove level object from equipped items
- 2905706: Mark equipped_item_level as optional for character profile response

## 0.3.9

### Patch Changes

- 58feba5: Mark hunter pets as having nullable names for the creature

## 0.3.8

### Patch Changes

- 33ba0ab: Add guild_crest as an optional entry in character appearance

## 0.3.7

### Patch Changes

- 65e97b3: Add skill requirements as optional property for items

## 0.3.6

### Patch Changes

- 7fa0b6a: Mark name on equipped item nullable
- 7fa0b6a: Mark link names as nullable for playable classes
- 4e749ba: Mark verbose_name from item subclass as nullable

## 0.3.5

### Patch Changes

- 0547909: Mark talent tree name and playable_specialization name as nullable

## 0.3.4

### Patch Changes

- 5cda67a: Add active_title to characterProfileSummary response
- 651b13a: Update readme

## 0.3.3

### Patch Changes

- 688edf6: Encode path parameters in endpoint helpers
- Updated dependencies [7f3ed8d]
  - @blizzard-api/core@4.5.2

## 0.3.2

### Patch Changes

- 972f552: Allow protected profile endpoint helpers to omit a resource token when using a user-scoped client.
- Updated dependencies [5fec0a6]
- Updated dependencies [972f552]
  - @blizzard-api/core@4.5.1

## 0.3.1

### Patch Changes

- 591d7a1: Use more types from the core package
- 73d685d: Mark a few item/quest names as nullable

## 0.3.0

### Minor Changes

- eb7a2fa: Add heirloom, journal, and account collection endpoints

### Patch Changes

- a040035: Share the World of Warcraft character, guild, and account profile base paths from `@blizzard-api/core`.

  `wowCharacterBasePath` now includes a leading slash so it matches the other WoW base path constants. The client accepts both forms, so existing requests are unaffected.

- a179c0d: Use more shared types from core
- Updated dependencies [3cc790b]
- Updated dependencies [a040035]
  - @blizzard-api/core@4.5.0

## 0.2.0

### Minor Changes

- 18b6d37: Add auction-house and ruleset endpoints
- 63c1c6e: Add support for Forever character, guild and account profiles

### Patch Changes

- a5a5be2: Mark category from QuestResponse and spell name from QuestRewards as nullable
- 728a792: Mark a recipe as having a nullable name
- 6376c89: Mark some profession and quest names as nullable
- 18841bf: Mark a bunch of responses as nullable to match what it is in non-english locales
- 0ac868b: Mark MountResponse requirement names as nullable
- a5f1236: Mark various values as nullable to match behaviour for other locales
- Updated dependencies [b7659c2]
  - @blizzard-api/core@4.4.0

## 0.1.1

### Patch Changes

- 1c66958: Provenance release

## 0.1.0

### Minor Changes

- 57c526b: Adds a new `@blizzard-api/wow-forever` package with helpers and response types for the `World of Warcraft: Forever` API.

### Patch Changes

- Updated dependencies [57c526b]
  - @blizzard-api/core@4.3.0
