# @blizzard-api/wow

## 4.4.0

### Minor Changes

- dcc45a5: Add optional level to skill requirement for items
- dfaeb1e: Properly lower-case various slugs passed into the final API path
- a64def4: Add movement_speed and stagger as possible statistics a character can have
- dcc45a5: Add playable_specializations to an equipped item requirement
- 9ed9128: Add spell as an optional property on enchantments
- 6121da1: Add optional rating to each character statistic and mark rating_normalized as optional
- cdea4de: Add optional charges property to equipped items
- 51cf52e: Add corruption to character statistics as an optional property
- 549d4e1: Add skill, usually profession, as an optionial requirement to equip an item
- e254423: Add ability as a possible item requirement
- fcd42ad: Add optional socket_bonus to equipped_items
- dcc45a5: Add artifact_xp, azerite_details and legacy to equipped item details
- 69809df: Various updates to mythic-keystone types

### Patch Changes

- bd2522a: Mark item spell descriptions as nullable
- 87a2199: Mark seasons as optional for character specific mythic keystone profiles
- baa1185: Mark journal spell names as nullable
- fdb7f78: Mark decors as optional for a character collection
- ab145e3: Mark spell names attached to items as having nullable names
- fe404e3: Mark selected_class_talent_tree and selected_spec_talent_tree as optional in a character-specialization loadout
- fbabda0: Mark display_string of an enchantment on an equipped item as optional
- 73c74d6: Mark spell tooltip descriptions in character specializations as nullable
- c31bdd7: Mark effects on a set for equipped items as optional
- 2cd5f28: Mark active_spec in the character appearance response optional
- a64def4: Mark all ratings as having optional value
- 6e05a9e: Mark level for an equipped item as optional
- 4440ca3: Mark selected_class_talents for character specialization loadouts as optional
- e602461: Mark decor source achievements as having nullable names
- 75bef0c: Mark some azerite_details properties as optional
- e8bd839: Mark active_specialization and specializations as optional for character specializations
- b188968: Mark source_item for enchantments as having nullable names
- 6872b41: Mark name as optional for socket_type
- ad8ecb5: Mark heirlooms as optional in character collection heirloom endpoint
- d1bb738: Mark talent and spell names in tooltips as nullable for character specializations
- f2b569b: Equipped item sets legacy can now be a string as well as a boolean
- f4dfb84: Narrow the faction type used as requirement for equipping items
- eb740f4: Mark in_progress quests as optional
- 0ed535d: Mark next_achievement as having a nullable name
- 9b6a6cc: Mark a specialization loadout as optional
- 27f5b34: Mark spell names in talent overrides_spell as optional
- 848fc8f: Mark decor_collected as optional
- Updated dependencies [9d7fd16]
- Updated dependencies [0adbd05]
  - @blizzard-api/core@4.6.0

## 4.3.1

### Patch Changes

- 17906f8: Mark variable character equipment requirements and item metadata as optional.
- aa31ca5: Accept the optional legacy flag on character equipment sets.
- 5ac443b: Mark character appearance customization names and guild crest RGBA values as optional.
- 4a16f53: Allow partial specialization references in character profession responses.
- d1286ce: Mark active hero talent fields optional and spell power costs nullable.
- 36ea4f2: Mark character soulbind traits and conduit sockets as optional.
- 780f7cd: Mark dungeon and raid expansion data as optional for character encounter responses.
- 93768cf: Mark character profession data as optional when the API omits it.
- 1097594: Mark auctions as optional

## 4.3.0

### Minor Changes

- 7934699: Add skill as a possible quest reward

### Patch Changes

- 371416d: Mark verbose_name in item subclass responses as nullable

## 4.2.17

### Patch Changes

- a5e9562: Add slug to guild and guild roster member responses
- Updated dependencies [559423d]
  - @blizzard-api/core@4.5.3

## 4.2.16

### Patch Changes

- 6570805: Mark description as optional for modified crafting reagent slot types
- d01bf4e: Add optional string slug to guild for character profile summaries
- da4ea95: Add an optional string slug to guilds
- 6072988: Add slug as an optional string to guild character achievements
- 6cda05e: Mark description as nullable for reputation factions

## 4.2.15

### Patch Changes

- 52938a1: Add slug as a property on each member of a group on mythic keystone leaderboard
- 721051f: Mark currency reward names as nullable
- 504c225: Add trade_skill_spell as a possible quest reward
- d6d8d19: Mark decor items as optional
- 8357f77: Mark creature type name as nullable
- d4d9a9b: Add slug to characters on pvp leaderboard

## 4.2.14

### Patch Changes

- 450e886: Mark an area name as nullable

## 4.2.13

### Patch Changes

- 58feba5: Mark hunter pets as having nullable names for the creature

## 4.2.12

### Patch Changes

- f989eac: Mark activities as optional for guild activity
- 375b7bb: Mark guild_crest as an optional entry in character appearance
- 55d8ab3: Add honor as an optional quest reward

## 4.2.11

### Patch Changes

- 6ed70fb: Mark some character profile properties optional
- f119979: Add/update max_reputation/min_reputation as optional number values to quest requirements

## 4.2.10

### Patch Changes

- 31293bb: Add follower response to quest rewards
- 68796e5: Add is_repeatable to quest response
- e8623a9: Mark title in quest response nullable

## 4.2.9

### Patch Changes

- 4b253f4: Add is_weekly to quest response
- f86c2f4: Add quests as a possible requirement for quests in the quest response

## 4.2.8

### Patch Changes

- 8639e6a: Significantly update quest response
- 4da07f7: Add minimum_skill_level and maximum_skill_level to profession response
- 94f5b95: Add brackets response to character pvp summary
- 1a18db4: Mark creature and abilities as having nullable names
- 780606f: Mark family optional for Creature responses
- 94f5b95: Mark pvp_map_statistics as optional for pvp character summary

## 4.2.7

### Patch Changes

- b01d530: Make modified crafting reagent descriptions nullable
- 21e0005: Mark quest type quests as having nullable names

## 4.2.6

### Patch Changes

- 783d07d: Mark compatible_categories name as nullable
- 2597504: Add limit_category to heirloom response

## 4.2.5

### Patch Changes

- f08b170: Update heirloom response with a bunch of new optional values
- e73f00c: Add additional_power_types as an optional field to Playable Class responses
- edb8894: Mark skill_tiers for professions as optional
- 4c44bbe: Mark creature family specialization as optional
- f013ad0: Mark weapon for heirlooms as optional
- b4cbfa3: Mark source_description as optional in heirloom response
- bafe069: Add optional is_effect_active to item set response
- 8e750e5: Add various types to the heirloom response
- 10b43df: Mark name and description as nullable for journal encounter
- b537e0c: Mark media from creature family as optional
- edddbb8: Mark compatible_categories name as optional
- 02ed5a1: Mark categories for profession skill tiers as optional

## 4.2.4

### Patch Changes

- fc32cef: Mark pet names as nullable
- 530186f: Mark talent names as nullable
- 651b13a: Update readme

## 4.2.3

### Patch Changes

- f614251: Mark area as nullable for quest areas
- 688edf6: Encode path parameters in endpoint helpers
- Updated dependencies [7f3ed8d]
  - @blizzard-api/core@4.5.2

## 4.2.2

### Patch Changes

- 777846e: Mark quest category name as nullable
- 972f552: Allow protected profile endpoint helpers to omit a resource token when using a user-scoped client.
- Updated dependencies [5fec0a6]
- Updated dependencies [972f552]
  - @blizzard-api/core@4.5.1

## 4.2.1

### Patch Changes

- a272ffe: Mark mount names as nullable
- 591d7a1: Use more types from the core package

## 4.2.0

### Minor Changes

- 24c96ce: Add item appearance, neighborhood map, account decor collection, character decor collection, and character house endpoints.

### Patch Changes

- a040035: Share the World of Warcraft character, guild, and account profile base paths from `@blizzard-api/core`.

  `wowCharacterBasePath` now includes a leading slash so it matches the other WoW base path constants. The client accepts both forms, so existing requests are unaffected.

- e69e912: Use more shared types from core
- Updated dependencies [3cc790b]
- Updated dependencies [a040035]
  - @blizzard-api/core@4.5.0

## 4.1.6

### Patch Changes

- 9b25423: Mark faction names from ReputationFactionResponse as nullable
- 7f2a568: Add OFFLINE as a realm population option
- a23ae8c: Mark quest names from QuestAreaResponse as nullable
- 4605cb8: Mark a pet ability name as nullish to match other locales
- Updated dependencies [b7659c2]
  - @blizzard-api/core@4.4.0

## 4.1.5

### Patch Changes

- Updated dependencies [57c526b]
  - @blizzard-api/core@4.3.0

## 4.1.4

### Patch Changes

- f9f697b: Make `leading_groups` optional on the mythic keystone leaderboard response

  The Blizzard API only publishes the leading groups of a mythic keystone period once the period has ended, so the leaderboard of the period that is currently running does not contain them.

- Updated dependencies [061384d]
  - @blizzard-api/core@4.2.0

## 4.1.3

### Patch Changes

- df39cf6: Fix wow.talent missing from the wow namespace object
- de56d53: Use core exported paths for some endpoints

## 4.1.2

### Patch Changes

- 2ea40f3: Mark realm names as being nullable
- cb51465: Mark title index names as nullable
- d357c00: Mark reputation faction names as nullable
- ac424c3: Mark realm categories as Development or any string as a backup
- c1621d1: Mark a modified crafting slot name as nullable
- e966390: Mark modified crafting category response name as nullable
- Updated dependencies [c8bde40]
  - @blizzard-api/core@4.1.3

## 4.1.1

### Patch Changes

- ea11c3f: Mark the name of a realm from a search as potentially undefined for certain locales

## 4.1.0

### Minor Changes

- e8d522d: Update ItemClassResponse and ItemSubclassResponse to match new returns from the API

### Patch Changes

- b986ddf: Mark parent_fixture name as nullable for Fixture responses

## 4.0.8

### Patch Changes

- c4948c6: Update housing decor fixtures to have a nullable name
- 496b6d0: Mark name as nullable for Fixtures
- Updated dependencies [d65a67e]
  - @blizzard-api/core@4.1.2

## 4.0.7

### Patch Changes

- da60607: Let the criteria key of achievement and journal responses infinitely loop itself to avoid having to manually guess how many layers Blizzard will add
- 3e3d29f: Mark package as not having any side effects to improve tree shakeability
- Updated dependencies [3e3d29f]
  - @blizzard-api/core@4.1.1

## 4.0.6

### Patch Changes

- be7df5a: Mark appearance_sets and slots as optional in CharacterTransmogCollectionSummaryResponse

## 4.0.5

### Patch Changes

- 9a1c90b: Rename ItemSubClass* variants to ItemSubclass* to match Blizzard's naming scheme.
- 7d0a2eb: Mark the locale based name of a searched mount as optional

## 4.0.4

### Patch Changes

- f55ccd7: Update journal encounter search to have a more accurate title property

## 4.0.3

### Patch Changes

- d12ccea: Add max_level as an optional value for keystone affix on mythic keystone leaderboard response
- 83c3763: Adjust various responses to use the new NonNeutralFactions type to remove the potential response of NEUTRAL as a faction
- d12ccea: Add mythic_rating object to leading_group elements on mythic keystone leaderboard response
- 035e44b: Add autocomplete for raid slugs for the mythic raid leaderboard request
- 83c3763: Don't allow neutral as a valid faction for input to mythic raid leaderboard
- Updated dependencies [83c3763]
  - @blizzard-api/core@4.1.0

## 4.0.2

### Patch Changes

- e9724b2: Mark descriptions of recipes as nullable
- 2195a15: Mark buyout as optional in a auction house posting

## 4.0.1

### Patch Changes

- ec61f80: Add quests as a potential source for decor

## 4.0.0

### Major Changes

- 100c1e8: Add support for node v26 and drop support for node v25.
- 4dac137: Drop support for node v20 as it is EOL

### Minor Changes

- 5f4912a: Add support for housing decor APIs
- 89f2d82: Improve treeshaking by allowing subpath imports (e.g. `@blizzard-api/wow/guild`)

### Patch Changes

- a1981e0: Mark description in Achievement response as nullable
- ad70e7b: Mark end_timestamp from Mythic Keystone Season API as nullable
- Updated dependencies [100c1e8]
- Updated dependencies [cc9dd15]
- Updated dependencies [4dac137]
  - @blizzard-api/core@4.0.0

## 3.0.6

### Patch Changes

- 9f80a2d: Make guild optional on character profile summary

## 3.0.5

### Patch Changes

- e3492f1: Name for categories in profession skill tiers can be null in different locales
- f12dd7a: Name for reputations can be null in different locales when retrieved from index
- 68d373d: Name for pvp tier can be null in different locales
- 5bb60b9: journal_instance and realm names can have strings on mythic raid leaderboard responses
- 6c2cf06: Update conduit names to be strings instead of specific english values to work correctly across locales
- 8a73d16: Update tech talent spell tooltip spells to have a nullish name in different locales
- 875a4df: Update title.source names to match different locales
- ce9162c: Name for talents can be null in different locales
- 42f0b39: Update spelltooltip cast_time and range to be strings instead of specific english values
- ec2b897: Add proper difficulty types to guild activities and remove non-translatable entries from journal names for difficulties
- 906a9d2: Name for playable specialization hero talent trees can be null in different locales when retrieved from index
- e84c45c: Name for mounts can be null in different locales when retrieved from index
- 7936fb7: Update crafting index responses to have name be nullish
- af2dad7: The name property from pet index and pet ability index can be null in non-english locales
- 7778162: Update realm status to be string to match different locales
- 0446e53: Name can be null when retrieved from encounter index
- d8d59cd: Add display_color as an optional property on each item in spells property on an equipped item
- 1f53f05: Name for quest areas can be null in different locales when retrieved from index
- 1b509f4: Correct the type of previewItem.uniqueEquipped of an item to just be a string across locales
- f36a264: Update customization choice name to be strings instead of specific english values to work correctly across locales
- Updated dependencies [5a8ae86]
  - @blizzard-api/core@3.0.2

## 3.0.4

### Patch Changes

- edc3fb7: Assets in media search are optional

## 3.0.3

### Patch Changes

- 6596aed: Make equipped_item_sets and some values related to sockets on gear optional

## 3.0.2

### Patch Changes

- d03aa92: Add alliance_crafted_item and horde_crafted_item to RecipeResponse
- 4e62e8f: Make item set effect is_active optional

## 3.0.1

### Patch Changes

- a3f007a: The title of the first section of a journal entry can be explicitly null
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
- 7829065: Update some types based on midnight release, mostly related to housing and new transmog system

### Patch Changes

- Updated dependencies [06b75d9]
- Updated dependencies [7734fe9]
- Updated dependencies [71fd204]
- Updated dependencies [98cbf93]
  - @blizzard-api/core@3.0.0

## 2.1.0

### Minor Changes

- 120a26f: Add characterPvpBracketStatistics

## 2.0.5

### Patch Changes

- Updated dependencies [eea4060]
  - @blizzard-api/core@2.1.1

## 2.0.4

### Patch Changes

- 461a8cb: Update statistic description to be nullable
- 7ef2b51: Correct the gender type for the character profile summary response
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

## 1.2.3

### Patch Changes

- d414f3e: Adjust exports in game packages to not be duplicated

## 1.2.2

### Patch Changes

- dddd542: Sort some types more naturally rather than strictly alphabetically
- 77fa6c3: Add type to active_hero_talent response part of CharacterSpecializationsSummaryResponse

## 1.2.1

### Patch Changes

- 7932e99: Explicitly export types as types
- Updated dependencies [6587647]
  - @blizzard-api/core@1.2.1

## 1.2.0

### Minor Changes

- 9108aeb: Add support for Character Professions APIs
- a77dc5d: Add support for the protected Guild APIs
- 0eb6dde: Add support for Character PvP APIs
- c202b50: Add support for Character Collections APIs
- 5c03ab5: Add support for Character Media APIs
- 6424b30: Add support for Character Soulbinds APIs
- f224581: Add support for Character Encounters APIs
- e6261b7: Add support for Character Titles APIs
- 455d766: Add support for Character Mythic Keystone Profile APIs
- 57f0f76: Add Account Profile API responses.
- 28b9676: Add support for Character Profile APIs
- d191168: Add support for Character Appearance APIs
- e102c3e: Add support for Character Statistics APIs
- 9a9714e: Add support for Character Equipment APIs
- 2029362: Add support for Character Specialization APIs
- 38de1fd: Add support for Character Reputations APIs
- 333fcda: Add support for Character Hunter Pets APIs
- 1d182dd: Add support for Character Achievement APIs
- 759f61b: Add support for Character Quests APIs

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

## 0.2.4

### Patch Changes

- 69fb010: Add hide_subclass_in_tooltips response value to ItemSubClassResponse, mark season_name as nullable in PvpSeasonResponse
- Updated dependencies [4cfce23]
  - @blizzard-api/core@0.1.2

## 0.2.3

### Patch Changes

- ca4888f: Add JSDoc comments on types, interfaces and functions
- c0d7647: Rename ItemSubclassResponse to ItemSubClassResponse and remove unintentional export of the `Effect` interface.
- 6210223: Update compatible node versions to include v22
- aaba86b: Properly export types from media search API
- Updated dependencies [f81101e]
- Updated dependencies [6210223]
  - @blizzard-api/core@0.1.1

## 0.2.2

### Patch Changes

- 14585c0: Rename itemSubclass to itemSubClass to match pattern of other functions

## 0.2.1

### Patch Changes

- 8b84de5: Expand on realm timezones and categories to include us/oce servers
- da19481: Add realm category and timezone for korean realms

## 0.2.0

### Minor Changes

- 08ab4d5: Add search parameters to all searchable wow endpoints

### Patch Changes

- Updated dependencies [884b180]
  - @blizzard-api/core@0.1.0

## 0.1.1

### Patch Changes

- 5008583: Update Journal response types

## 0.1.0

### Minor Changes

- 3025e0d: Implement response types for the remaining APIs

## 0.0.7

### Patch Changes

- 7bc02fc: Add APIs for power type, professions, pvp seasons, pvp tier, quests, realms, regions and reputations
- 50774d5: Add APIs for spell, talent, tech talent, title and toy
- c222b8f: Add APIs for guild crests, heirlooms, items, journals, media search, modified crafting, mounts, mythic keystone affixes, mythic keystone dungeons, mythic keystone leaderboards, mythic raid leaderboards and wow tokens.
- 299c4e4: Add APIs for pet, playable classes, playable races, and playables specializations
- Updated dependencies [83ce05c]
  - @blizzard-api/core@0.0.9

## 0.0.6

### Patch Changes

- Updated dependencies [31485bc]
  - @blizzard-api/core@0.0.8

## 0.0.5

### Patch Changes

- Updated dependencies [9c3e6bf]
  - @blizzard-api/core@0.0.7

## 0.0.4

### Patch Changes

- 18eb55e: Add typings for auction-house and connected-realm endpoints
- b269122: Add responses for the achievement API
- 6a65dd0: Add azerite-essence, creature, covenant endpoints (currently without return types)
- Updated dependencies [10b71a6]
- Updated dependencies [0ddc74e]
  - @blizzard-api/core@0.0.6

## 0.0.3

### Patch Changes

- 190f5e7: Update achievements implementation based on core updates
- Updated dependencies [7388a3b]
  - @blizzard-api/core@0.0.5

## 0.0.2

### Patch Changes

- 512f778: Shuffle around files a bit and separate resource keys for simplicity and maintenance
- Updated dependencies [3d9b073]
  - @blizzard-api/core@0.0.4

## 0.0.1

### Patch Changes

- 3ea04fa: Begin the creation of @blizzard-api/wow with achievement API types
- Updated dependencies [06dc41d]
  - @blizzard-api/core@0.0.3
