import type {
  Color,
  IdKey,
  NameId,
  NameIdKey,
  NameType,
  NullishNameIdKey,
  NullishNameType,
  ResponseBase,
} from '@blizzard-api/core';
import type { CharacterReference } from '../shared/types';

/**
 * The response for a character equipment summary.
 * @see {@link https://develop.battle.net/documentation/world-of-warcraft/game-data-apis}
 */
export interface CharacterEquipmentSummaryResponse extends ResponseBase {
  character: CharacterReference;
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
  charges?: number;
  display_string: null | string;
  enchantment_id: number;
  enchantment_slot: EnchantmentSlot;
  source_item?: NullishNameIdKey;
}

interface EnchantmentSlot {
  id: number;
  type?: string;
}

interface EquippedItem {
  armor?: Armor;
  binding?: NameType;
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
  item_starts_quest?: ItemStartsQuest;
  item_subclass: NameIdKey;
  level?: DisplayStringValue;
  limit_category?: string;
  media: IdKey;
  modified_appearance_id?: number;
  modified_crafting_stat?: Array<ModifiedCraftingStat>;
  name: null | string;
  name_description?: NameDescription;
  quality: NameType;
  quantity?: number;
  requirements?: Requirements;
  sell_price?: SellPrice;
  set?: Set;
  shield_block?: Armor;
  slot: NameType;
  sockets?: Array<Socket>;
  spells?: Array<Spell>;
  stats?: Array<Stat>;
  transmog?: Transmog;
  unique_equipped?: string;
  weapon?: Weapon;
}

interface ItemElement {
  is_equipped?: boolean;
  item: NullishNameIdKey;
}

interface ItemStartsQuest {
  display_string: string;
  quest: NameIdKey;
}

interface ModifiedCraftingStat extends NameId, NameType {}

interface NameDescription {
  color: Color;
  display_string: string;
}

interface PlayableClasses {
  display_string: string;
  links: Array<NullishNameIdKey>;
}

interface ReputationRequirement {
  display_string: string;
  faction: NullishNameIdKey;
  min_reputation_level: number;
}

interface Requirements {
  level?: DisplayStringValue;
  playable_classes?: PlayableClasses;
  reputation?: ReputationRequirement;
  skill?: SkillRequirement;
}

interface SellPrice {
  display_strings: DisplayStrings;
  value: number;
}

interface Set {
  display_string: string;
  effects: Array<Effect>;
  item_set: NullishNameIdKey;
  items: Array<ItemElement>;
}

interface SkillRequirement {
  display_string: string;
  level: number;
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
  description: null | string;
  display_color?: Color;
  spell: NullishNameIdKey;
}

interface Stat {
  display: NameDescription;
  is_equip_bonus?: boolean;
  is_hidden?: boolean;
  is_negated?: boolean;
  type?: NullishNameType;
  value?: number;
}

interface Transmog {
  display_string: string;
  item: NullishNameIdKey;
  item_modified_appearance_id: number;
  second_item?: NullishNameIdKey;
  second_item_modified_appearance_id?: number;
}

interface Weapon {
  attack_speed?: DisplayStringValue;
  damage: Damage;
  dps?: DisplayStringValue;
}
