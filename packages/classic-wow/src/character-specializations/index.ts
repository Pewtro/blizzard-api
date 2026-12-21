import type { ProfileClassicNamespaces, Resource } from '@blizzard-api/core';
import { wowCharacterBasePath } from '@blizzard-api/core';
import type { CharacterSpecializationsSummaryResponse } from './types';

/**
 * @param namespace The namespace to use. See {@link ProfileClassicNamespaces}.
 * @param realmSlug The slug of the realm.
 * @param characterName The lowercase name of the character.
 * @returns a summary of a character's specializations.
 */
export function characterSpecializationsSummary(
  namespace: ProfileClassicNamespaces,
  realmSlug: string,
  characterName: string,
): Resource<CharacterSpecializationsSummaryResponse> {
  return {
    namespace,
    path: `${wowCharacterBasePath}/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(characterName.toLowerCase())}/specializations`,
  };
}
