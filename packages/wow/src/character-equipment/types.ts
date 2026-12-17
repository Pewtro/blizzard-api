import type { Character, Color, IdKey, NameId, NameIdKey, NameType, ResponseBase } from '@blizzard-api/core';

export interface CharacterEquipmentSummaryResponse extends ResponseBase {
  character: Character;
  equipped_item_sets?: Array<Set>;
  equipped_items: Array<EquippedItem>;
}

interface Armor {
  display: NameDescription;
  value: number;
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
  display_string: string;
  enchantment_id: number;
  enchantment_slot: EnchantmentSlot;
  source_item?: NameIdKey;
}

interface EnchantmentSlot {
  id: number;
  type: string;
}

interface EquippedItem {
  armor?: Armor;
  binding: NameType;
  bonus_list?: Array<number>;
  context?: number;
  description?: string;
  durability?: DisplayStringValue;
  enchantments?: Array<Enchantment>;
  inventory_type: NameType;
  is_subclass_hidden?: boolean;
  item: IdKey;
  item_class: NameIdKey;
  item_subclass: NameIdKey;
  level: DisplayStringValue;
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
  value: NameType;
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

interface PlayableClasses {
  display_string: string;
  links: Array<NameIdKey>;
}

interface ReputationRequirement {
  display_string: string;
  faction: NameIdKey;
  min_reputation_level: number;
}

interface Requirements {
  faction?: FactionRequirement;
  level?: RequirementsLevel;
  playable_classes?: PlayableClasses;
  playable_races?: PlayableClasses;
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
  effects: Array<Effect>;
  item_set: NameIdKey;
  items: Array<ItemElement>;
  legacy?: boolean | string;
}

interface SkillRequirement {
  display_string: string;
  profession: NameIdKey;
}

interface Socket {
  context?: number;
  display_color?: Color;
  display_string?: string;
  item?: NameIdKey;
  media?: IdKey;
  socket_type: NameType;
}

interface Spell {
  description: string;
  display_color?: Color;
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
