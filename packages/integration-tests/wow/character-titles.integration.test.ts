import { characterTitlesSummary } from '@blizzard-api/wow/character-titles';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterTitlesSummaryResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-titles integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character titles', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterTitlesSummary(characterRealm, characterName)),
    );
    const parsed = characterTitlesSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character titles validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
