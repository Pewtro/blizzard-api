import { characterSpecializationsSummary } from '@blizzard-api/classic-wow/character-specializations';
import { describe, expect, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterSpecializationsSummaryResponseSchema } from '../../../generated/schemas/classic-wow';
import { requestWithRandomClassicWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('classic-wow character specialization integration', async () => {
  const client = await getIntegrationTestClient();
  test.each([
    { character: 'reonwar', namespace: 'profile-classic1x', realm: 'soulseeker' },
    { character: 'putro', namespace: 'profile-classic', realm: 'shekzeer' },
    { character: 'kytahela', namespace: 'profile-classicann', realm: 'thunderstrike' },
  ] as const)(
    'fetches specialization summary for a character on $namespace',
    async ({ character, namespace, realm }) => {
      let resp: unknown;
      let requestedCharacter: { name: string; realm: string } = { name: character, realm };
      if (namespace === 'profile-classic1x') {
        resp = await client.sendRequest(characterSpecializationsSummary(namespace, realm, character));
      } else {
        const request = await requestWithRandomClassicWowCharacter(namespace, ({ name, realm: characterRealm }) =>
          client.sendRequest(characterSpecializationsSummary(namespace, characterRealm, name)),
        );
        resp = request.response;
        requestedCharacter = { name: request.name, realm: request.realm };
      }
      const parsed = characterSpecializationsSummaryResponseSchema.safeParse(resp);
      if (!parsed.success) {
        console.error(
          'Character specialization summary validation failed:',
          requestedCharacter.realm,
          requestedCharacter.name,
          prettifyError(parsed.error),
        );
      }
      expect(parsed.success).toBe(true);
    },
  );
});
