import type { ProfileClassicNamespaces, Resource } from '@blizzard-api/core';
import { wowCharacterBasePath } from '@blizzard-api/core';
import type { CharacterHunterPetsSummaryResponse } from './types';

/**
 * If the character is a hunter, returns a summary of the character's hunter pets. Otherwise, returns an HTTP 404 Not Found error.
 * @param namespace The namespace to use. See {@link ProfileClassicNamespaces}.
 * @param realmSlug The slug of the realm.
 * @param characterName The lowercase name of the character.
 * @returns a summary of the character's hunter pets.
 */
export function characterHunterPetsSummary(
  namespace: ProfileClassicNamespaces,
  realmSlug: string,
  characterName: string,
): Resource<CharacterHunterPetsSummaryResponse> {
  return {
    namespace,
    path: `${wowCharacterBasePath}/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(characterName.toLowerCase())}/hunter-pets`,
  };
}
