import type { Character, Color, IdKey, NameId, NameIdKey, Realm, ResponseBase } from '@blizzard-api/core';

export interface CharacterMythicKeystoneProfileIndexResponse extends ResponseBase {
  character: Character;
  current_mythic_rating?: MythicRating;
  current_period: CurrentPeriod;
  seasons?: Array<IdKey>;
}

export interface CharacterMythicKeystoneSeasonDetailsResponse extends ResponseBase {
  best_runs: Array<BestRun>;
  character: Character;
  mythic_rating: MythicRating;
  season: IdKey;
}

interface BestRun {
  completed_timestamp: number;
  dungeon: NameIdKey;
  duration: number;
  is_completed_within_time: boolean;
  keystone_affixes?: Array<NameIdKey>;
  keystone_level: number;
  map_rating?: MythicRating;
  members: Array<Member>;
  mythic_rating: MythicRating;
}

interface CurrentPeriod {
  best_runs?: Array<BestRun>;
  period: IdKey;
}

interface Member {
  character: MemberCharacter;
  equipped_item_level: number;
  race: NameIdKey;
  specialization: NameIdKey;
}

interface MemberCharacter extends NameId {
  realm: Realm;
  slug?: string;
}

interface MythicRating {
  color: Color;
  rating: number;
}
