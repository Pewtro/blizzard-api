import { characterAppearanceSummary } from '@blizzard-api/wow/character-appearance';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterAppearanceResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-appearance integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character appearance', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterAppearanceSummary(characterRealm, characterName)),
    );
    const parsed = characterAppearanceResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character appearance validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
