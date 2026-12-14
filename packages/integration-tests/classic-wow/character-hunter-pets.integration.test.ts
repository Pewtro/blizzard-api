import { characterHunterPetsSummary } from '@blizzard-api/classic-wow/character-hunter-pets';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterHunterPetsSummaryResponseSchema } from '../../../generated/schemas/classic-wow';
import { requestWithRandomClassicWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('classic-wow character hunter pets integration', async () => {
  const client = await getIntegrationTestClient();

  test('fetches hunter pets summary for a character', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomClassicWowCharacter(
      'profile-classic',
      ({ name: characterName, realm: characterRealm }) =>
        client.sendRequest(characterHunterPetsSummary('profile-classic', characterRealm, characterName)),
      3,
    );
    const parsed = characterHunterPetsSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character hunter pets summary validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
