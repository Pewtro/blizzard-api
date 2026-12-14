import { characterEquipmentSummary } from '@blizzard-api/wow/character-equipment';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterEquipmentSummaryResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character equipment integration', async () => {
  const client = await getIntegrationTestClient();
  test('fetches equipment summary for a character', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterEquipmentSummary(characterRealm, characterName)),
    );
    const parsed = characterEquipmentSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character equipment summary validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
