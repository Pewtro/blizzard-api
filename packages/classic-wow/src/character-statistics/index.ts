import type { ProfileClassicNamespaces, Resource } from '@blizzard-api/core';
import { wowCharacterBasePath } from '@blizzard-api/core';
import type { CharacterStatisticsSummaryResponse } from './types';

/**
 * @param namespace The namespace to use. See {@link ProfileClassicNamespaces}.
 * @param realmSlug The slug of the realm.
 * @param characterName The lowercase name of the character.
 * @returns a statistics summary for a character.
 */
export function characterStatisticsSummary(
  namespace: ProfileClassicNamespaces,
  realmSlug: string,
  characterName: string,
): Resource<CharacterStatisticsSummaryResponse> {
  return {
    namespace,
    path: `${wowCharacterBasePath}/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(characterName.toLowerCase())}/statistics`,
  };
}
