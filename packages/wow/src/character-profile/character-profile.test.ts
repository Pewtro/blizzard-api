import { describe, expect, test } from 'vitest';
import { characterProfileStatus, characterProfileSummary } from './index';

describe('characterProfileSummary', () => {
  test('should return the correct resource object', () => {
    const realmSlug = 'Example-Realm';
    const characterName = 'Example-Character';

    const result = characterProfileSummary(realmSlug, characterName);

    expect(result).toEqual({
      namespace: 'profile',
      path: '/profile/wow/character/example-realm/example-character',
    });
  });
});

describe('characterProfileStatus', () => {
  test('should return the correct resource object', () => {
    const realmSlug = 'Example-Realm';
    const characterName = 'Example-Character';

    const result = characterProfileStatus(realmSlug, characterName);

    expect(result).toEqual({
      namespace: 'profile',
      path: '/profile/wow/character/example-realm/example-character/status',
    });
  });
});
