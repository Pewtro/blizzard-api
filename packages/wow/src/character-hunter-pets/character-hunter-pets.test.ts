import { describe, expect, test } from 'vitest';
import { characterHunterPetsSummary } from './index';

describe('characterHunterPetsSummary', () => {
  test('should return the correct resource object', () => {
    const realmSlug = 'testRealm';
    const characterName = 'testCharacter';

    const expectedResource = {
      namespace: 'profile',
      path: `/profile/wow/character/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(characterName.toLowerCase())}/hunter-pets`,
    };

    const result = characterHunterPetsSummary(realmSlug, characterName);

    expect(result).toEqual(expectedResource);
  });
});
