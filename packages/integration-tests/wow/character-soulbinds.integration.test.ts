import { characterSoulbinds } from '@blizzard-api/wow/character-soulbinds';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterSoulbindsResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-soulbinds integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character soulbinds', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterSoulbinds(characterRealm, characterName)),
    );
    const parsed = characterSoulbindsResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character soulbinds validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
