import { characterMediaSummary } from '@blizzard-api/wow/character-media';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterMediaSummaryResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character media integration', async () => {
  const client = await getIntegrationTestClient();
  test('fetches media summary for a character', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterMediaSummary(characterRealm, characterName)),
    );
    const parsed = characterMediaSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character media summary validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
