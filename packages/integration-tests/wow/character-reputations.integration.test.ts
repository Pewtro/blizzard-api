import { characterReputationsSummary } from '@blizzard-api/wow/character-reputations';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterReputationsSummaryResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-reputations integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character reputations', async ({ expect }) => {
    const { response: resp } = await requestWithRandomWowCharacter(({ name, realm }) =>
      client.sendRequest(characterReputationsSummary(realm, name)),
    );
    const parsed = characterReputationsSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character reputations validation failed:', prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
