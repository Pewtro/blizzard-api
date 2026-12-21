import type { ProfileClassicNamespaces, Resource } from '@blizzard-api/core';
import { wowCharacterBasePath } from '@blizzard-api/core';
import type { CharacterEquipmentSummaryResponse } from './types';

/**
 * Returns a summary of the items equipped by a character.
 * @param namespace The namespace to use. See {@link ProfileClassicNamespaces}.
 * @param realmSlug The realm slug.
 * @param characterName The character name.
 * @returns The character equipment summary.
 */
export function characterEquipmentSummary(
  namespace: ProfileClassicNamespaces,
  realmSlug: string,
  characterName: string,
): Resource<CharacterEquipmentSummaryResponse> {
  return {
    namespace,
    path: `${wowCharacterBasePath}/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(characterName.toLowerCase())}/equipment`,
  };
}
