import { characterReputationsSummary } from '@blizzard-api/wow/character-reputations';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterReputationsSummaryResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-reputations integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character reputations', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterReputationsSummary(characterRealm, characterName)),
    );
    const parsed = characterReputationsSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character reputations validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
