import type { NullishNameId, ResponseBase } from '@blizzard-api/core';
import type { CharacterReference } from '../shared/types';

/**
 * The response for a character PvP summary.
 * @see {@link https://develop.battle.net/documentation/world-of-warcraft/game-data-apis}
 */
export interface CharacterPvpSummaryResponse extends ResponseBase {
  character: CharacterReference;
  honorable_kills: number;
  pvp_map_statistics?: Array<PvpMapStatistic>;
  pvp_rank: number;
}

interface MatchStatistics {
  lost: number;
  played: number;
  won: number;
}

interface PvpMapStatistic {
  match_statistics: MatchStatistics;
  world_map: NullishNameId;
}
