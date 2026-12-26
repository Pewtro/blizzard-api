import type {
  Character,
  Color,
  IdKey,
  NameId,
  NameIdKey,
  NameType,
  NonNeutralFaction,
  NullishNameIdKey,
  ResponseBase,
} from '@blizzard-api/core';

export interface CharacterEquipmentSummaryResponse extends ResponseBase {
  character: Character;
  equipped_item_sets?: Array<Set>;
  equipped_items: Array<EquippedItem>;
}

interface Armor {
  display: NameDescription;
  value: number;
}

interface AzeriteDetails {
  level?: AzeriteLevel;
  percentage_to_next_level?: number;
  selected_essences?: Array<AzeriteEssence>;
  selected_powers?: Array<AzeritePower>;
  selected_powers_string?: string;
}

interface AzeriteEssence {
  display_string?: string;
  essence?: NameIdKey;
  main_spell_tooltip?: SpellTooltip;
  media?: IdKey;
  passive_spell_tooltip?: SpellTooltip;
  rank?: number;
  slot: number;
}

interface AzeriteLevel {
  display_string: string;
  value: number;
}

interface AzeritePower {
  id: number;
  is_display_hidden?: boolean;
  spell_tooltip?: SpellTooltip;
  tier: number;
}

interface Damage {
  damage_class: NameType;
  display_string: string;
  max_value: number;
  min_value: number;
}

interface DisplayStrings {
  copper: string;
  gold: string;
  header: string;
  silver: string;
}

interface DisplayStringValue {
  display_string: string;
  value: number;
}

interface Effect {
  display_string: string;
  is_active?: boolean;
  required_count: number;
}

interface Enchantment {
  display_string?: string;
  enchantment_id: number;
  enchantment_slot: EnchantmentSlot;
  source_item?: NullishNameIdKey;
  spell?: EnchantmentSpell;
}

interface EnchantmentSlot {
  id: number;
  type: string;
}

interface EnchantmentSpell {
  description: string;
  spell: NameIdKey;
}

interface EquippedItem {
  armor?: Armor;
  artifact_xp?: number;
  azerite_details?: AzeriteDetails;
  binding: NameType;
  bonus_list?: Array<number>;
  charges?: DisplayStringValue;
  context?: number;
  description?: string;
  durability?: DisplayStringValue;
  enchantments?: Array<Enchantment>;
  inventory_type: NameType;
  is_subclass_hidden?: boolean;
  item: IdKey;
  item_class: NameIdKey;
  item_subclass: NameIdKey;
  legacy?: string;
  level?: DisplayStringValue;
  limit_category?: string;
  media: IdKey;
  modified_appearance_id?: number;
  modified_crafting_stat?: Array<ModifiedCraftingStat>;
  name: string;
  name_description?: NameDescription;
  quality: NameType;
  quantity: number;
  requirements?: Requirements;
  sell_price?: SellPrice;
  set?: Set;
  shield_block?: Armor;
  slot: NameType;
  socket_bonus?: string;
  sockets?: Array<Socket>;
  spells?: Array<Spell>;
  stats?: Array<Stat>;
  timewalker_level?: number;
  transmog?: Transmog;
  unique_equipped?: string;
  upgrades?: ItemUpgrades;
  weapon?: Weapon;
}

interface FactionRequirement {
  display_string: string;
  value: NonNeutralFaction;
}

interface ItemAbility {
  display_string: string;
  spell: NameIdKey;
}

interface ItemElement {
  is_equipped?: boolean;
  item: NameIdKey;
}

interface ItemUpgrades {
  display_string: string;
  max_value: number;
  value: number;
}

interface ModifiedCraftingStat extends NameId, NameType {}

interface NameDescription {
  color: Color;
  display_string: string;
}

interface OptionalNameType {
  name?: string;
  type: string;
}

interface PlayableClassRaceSpec {
  display_string: string;
  links: Array<NameIdKey>;
}

interface ReputationRequirement {
  display_string: string;
  faction: NameIdKey;
  min_reputation_level: number;
}

interface Requirements {
  ability?: ItemAbility;
  faction?: FactionRequirement;
  level?: RequirementsLevel;
  playable_classes?: PlayableClassRaceSpec;
  playable_races?: PlayableClassRaceSpec;
  playable_specializations?: PlayableClassRaceSpec;
  reputation?: ReputationRequirement;
  skill?: SkillRequirement;
}

interface RequirementsLevel {
  display_string: string;
  value?: number;
}

interface SellPrice {
  display_strings: DisplayStrings;
  value: number;
}

interface Set {
  display_string: string;
  effects?: Array<Effect>;
  item_set: NameIdKey;
  items: Array<ItemElement>;
  legacy?: boolean | string;
}

interface SkillRequirement {
  display_string: string;
  level?: number;
  profession: NameIdKey;
}

interface Socket {
  context?: number;
  display_color?: Color;
  display_string?: string;
  item?: NameIdKey;
  media?: IdKey;
  socket_type: OptionalNameType;
}

interface Spell {
  description: null | string;
  display_color?: Color;
  spell: NullishNameIdKey;
}

interface SpellTooltip {
  cast_time: string;
  cooldown?: string;
  description: string;
  range?: string;
  spell: NameIdKey;
}

interface Stat {
  display: NameDescription;
  is_equip_bonus?: boolean;
  is_negated?: boolean;
  type: NameType;
  value: number;
}

interface Transmog {
  display_string: string;
  item: NameIdKey;
  item_modified_appearance_id: number;
  second_item?: NameIdKey;
  second_item_modified_appearance_id?: number;
}

interface Weapon {
  attack_speed: DisplayStringValue;
  damage: Damage;
  dps: DisplayStringValue;
}
