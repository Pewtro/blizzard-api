import { characterProfessionsSummary } from '@blizzard-api/wow/character-professions';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterProfessionsSummaryResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-professions integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character professions', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterProfessionsSummary(characterRealm, characterName)),
    );
    const parsed = characterProfessionsSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character professions validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
