import type { Faction, Gender, Href, NameIdKey, NullishNameIdKey, Realm, ResponseBase } from '@blizzard-api/core';

export type { CharacterProfileStatusResponse } from '../../../wow/src/character-profile/types';

export interface CharacterProfileSummaryResponse extends ResponseBase {
  achievement_points?: number;
  achievements?: Href;
  active_spec?: NameIdKey;
  active_title?: { name: string };
  appearance: Href;
  average_item_level: number;
  character_class: NullishNameIdKey;
  equipment: Href;
  equipped_item_level: number;
  experience: number;
  faction: Faction;
  gender: Gender;
  guild?: Guild;
  hunter_pets?: Href;
  id: number;
  //Hardcore only
  is_ghost?: boolean;
  //Hardcore only
  is_self_found?: boolean;
  last_login_timestamp: number;
  level: number;
  media: Href;
  name: string;
  pvp_summary: Href;
  race: NullishNameIdKey;
  realm: Realm;
  reputations?: Href;
  specializations: Href;
  statistics: Href;
  titles: Href;
}

interface Guild extends NameIdKey {
  faction: Faction;
  realm: Realm;
}
