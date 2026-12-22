import type { Character, NameIdKey, ResponseBase } from '@blizzard-api/core';

export interface CharacterStatisticsSummaryResponse extends ResponseBase {
  agility: BaseEffectiveStat;
  armor: BaseEffectiveStat;
  attack_power: number;
  avoidance: Rating;
  block: Rating;
  bonus_armor: number;
  character: Character;
  corruption?: Corruption;
  dodge: Rating;
  health: number;
  intellect: BaseEffectiveStat;
  lifesteal: Rating;
  main_hand_damage_max: number;
  main_hand_damage_min: number;
  main_hand_dps: number;
  main_hand_speed: number;
  mana_regen: number;
  mana_regen_combat: number;
  mastery: Rating;
  melee_crit: Rating;
  melee_haste: Rating;
  movement_speed?: number;
  off_hand_damage_max: number;
  off_hand_damage_min: number;
  off_hand_dps: number;
  off_hand_speed: number;
  parry: Rating;
  power: number;
  power_type: NameIdKey;
  ranged_crit: Rating;
  ranged_haste: Rating;
  speed: Rating;
  spell_crit: Rating;
  spell_haste: Rating;
  spell_penetration: number;
  spell_power: number;
  stagger?: number;
  stamina: BaseEffectiveStat;
  strength: BaseEffectiveStat;
  versatility: number;
  versatility_damage_done_bonus: number;
  versatility_damage_taken_bonus: number;
  versatility_healing_done_bonus: number;
}

interface BaseEffectiveStat {
  base: number;
  effective: number;
}
interface Corruption {
  corruption: number;
  corruption_resistance: number;
  effective_corruption: number;
}

interface Rating {
  rating?: number;
  rating_bonus: number;
  rating_normalized?: number;
  value?: number;
}
