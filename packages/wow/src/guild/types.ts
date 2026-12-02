import type {
  Character,
  Color,
  Faction,
  Factions,
  Href,
  IdKey,
  NameId,
  NameIdKey,
  Realm,
  ResponseBase,
} from '@blizzard-api/core';

export interface GuildAchievementsResponse extends ResponseBase {
  achievements: Array<Achievement>;
  category_progress: Array<CategoryProgress>;
  guild: Guild;
  recent_events: Array<RecentEvent>;
  total_points: number;
  total_quantity: number;
}

export interface GuildActivityResponse extends ResponseBase {
  activities?: Array<ActivityElement>;
  guild: Guild;
}

export interface GuildResponse extends NameId, ResponseBase {
  achievement_points: number;
  achievements: Href;
  activity: Href;
  created_timestamp: number;
  crest: Crest;
  faction: Faction;
  member_count: number;
  name_search: string;
  realm: Realm;
  roster: Href;
  slug: string;
}

export interface GuildRosterResponse extends ResponseBase {
  guild: Guild;
  members: Array<Member>;
}

interface Achievement {
  achievement: NameIdKey;
  completed_timestamp?: number;
  criteria?: Criteria;
  id: number;
}

interface ActivityElement {
  activity: { type: string };
  character_achievement?: CharacterAchievement;
  encounter_completed?: EncounterActivity;
  timestamp: number;
}

interface Border {
  color: RgbWithId;
  id: number;
  media: IdKey;
}

interface CategoryProgress {
  category: NameIdKey;
  points: number;
  quantity: number;
}

interface CharacterAchievement {
  achievement: NameIdKey;
  character: Character & { slug?: string };
}

interface ChildCriterum {
  amount: number;
  id: number;
  is_completed: boolean;
}

interface Crest {
  background: { color: RgbWithId };
  border: Border;
  emblem: Border;
}

interface Criteria {
  amount?: number;
  child_criteria?: Array<ChildCriterum>;
  id: number;
  is_completed: boolean;
}

interface EncounterActivity {
  encounter: NameIdKey;
  mode: { name: string; type: ModeType };
}

interface Guild extends NameIdKey {
  faction: Faction;
  realm: Realm;
  slug?: string;
}

interface Member {
  character: RosterMemberCharacter;
  rank: number;
}

type ModeType =
  | 'HEROIC'
  | 'LEGACY_10_MAN'
  | 'LEGACY_10_MAN_HEROIC'
  | 'LEGACY_25_MAN'
  | 'LEGACY_25_MAN_HEROIC'
  | 'LFR'
  | 'MYTHIC'
  | 'MYTHIC_KEYSTONE'
  | 'NORMAL';

interface RecentEvent {
  achievement: NameIdKey;
  timestamp: number;
}

interface RgbWithId {
  id: number;
  rgba: Color;
}

interface RosterMemberCharacter extends Character {
  faction: { type: Factions };
  level: number;
  playable_class: IdKey;
  playable_race: IdKey;
  slug: string;
}
