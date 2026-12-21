import { wowCharacterBasePath } from '@blizzard-api/core';
import { describe, expect, test } from 'vitest';
import { characterProfileStatus, characterProfileSummary } from './index';

const namespaces = ['profile-classic1x', 'profile-classic', 'profile-classicann'] as const;

describe('characterProfileStatus', () => {
  test.each(namespaces)(
    'should return the correct resource for character profile status in the %s namespace',
    (namespace) => {
      const realmSlug = 'Some-Realm';
      const characterName = 'Some-Character';

      const result = characterProfileStatus(namespace, realmSlug, characterName);

      expect(result).toEqual({
        namespace,
        path: `${wowCharacterBasePath}/some-realm/some-character/status`,
      });
    },
  );
});

describe('characterProfileSummary', () => {
  test.each(namespaces)(
    'should return the correct resource for character profile summary in the %s namespace',
    (namespace) => {
      const realmSlug = 'Some-Realm';
      const characterName = 'Some-Character';

      const result = characterProfileSummary(namespace, realmSlug, characterName);

      expect(result).toEqual({
        namespace,
        path: `${wowCharacterBasePath}/some-realm/some-character`,
      });
    },
  );
});
