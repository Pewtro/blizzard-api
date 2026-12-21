import type { ProfileClassicNamespaces, Resource } from '@blizzard-api/core';
import { wowCharacterBasePath } from '@blizzard-api/core';
import type { CharacterMediaSummaryResponse } from './types';

/**
 * @param namespace The namespace to use. See {@link ProfileClassicNamespaces}.
 * @param realmSlug The slug of the realm.
 * @param characterName The lowercase name of the character.
 * @returns a summary of the media assets available for a character (such as an avatar render).
 */
export function characterMediaSummary(
  namespace: ProfileClassicNamespaces,
  realmSlug: string,
  characterName: string,
): Resource<CharacterMediaSummaryResponse> {
  return {
    namespace,
    path: `${wowCharacterBasePath}/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(characterName.toLowerCase())}/character-media`,
  };
}
