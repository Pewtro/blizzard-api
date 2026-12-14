import { characterSpecializationsSummary } from '@blizzard-api/wow/character-specializations';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterSpecializationsSummaryResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-specializations integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character specializations', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterSpecializationsSummary(characterRealm, characterName)),
    );
    const parsed = characterSpecializationsSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character specializations validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
