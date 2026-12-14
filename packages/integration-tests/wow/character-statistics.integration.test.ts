import { characterStatisticsSummary } from '@blizzard-api/wow/character-statistics';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterStatisticsSummaryResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character statistics integration', async () => {
  const client = await getIntegrationTestClient();
  test('fetches statistics summary for a character', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterStatisticsSummary(characterRealm, characterName)),
    );
    const parsed = characterStatisticsSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character statistics summary validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
