import { characterReputationsSummary } from '@blizzard-api/classic-wow/character-reputations';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterReputationsSummaryResponseSchema } from '../../../generated/schemas/classic-wow';
import { requestWithRandomClassicWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('classic-wow character-reputations integration', async () => {
  const client = await getIntegrationTestClient();

  test('validates character reputations for a random anniversary character', async ({ expect }) => {
    const { name, realm, response } = await requestWithRandomClassicWowCharacter(
      'profile-classicann',
      ({ name: characterName, realm: characterRealm }) =>
        client.sendRequest(characterReputationsSummary('profile-classicann', characterRealm, characterName)),
    );
    const parsed = characterReputationsSummaryResponseSchema.safeParse(response);
    if (!parsed.success) {
      console.error('Classic character reputations validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
