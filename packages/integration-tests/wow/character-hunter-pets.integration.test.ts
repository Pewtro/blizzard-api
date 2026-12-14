import { characterHunterPetsSummary } from '@blizzard-api/wow/character-hunter-pets';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterHunterPetsSummaryResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-hunter-pets integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character hunter pets', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(
      ({ name: characterName, realm: characterRealm }) =>
        client.sendRequest(characterHunterPetsSummary(characterRealm, characterName)),
      3,
    );
    const parsed = characterHunterPetsSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character hunter pets validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
