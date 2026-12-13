import { characterMediaSummary } from '@blizzard-api/classic-wow/character-media';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterMediaSummaryResponseSchema } from '../../../generated/schemas/classic-wow';
import { requestWithRandomClassicWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('classic-wow character media integration', async () => {
  const client = await getIntegrationTestClient();
  test('fetches media summary for a character', async ({ expect }) => {
    const { response: resp } = await requestWithRandomClassicWowCharacter('profile-classic', ({ name, realm }) =>
      client.sendRequest(characterMediaSummary('profile-classic', realm, name)),
    );
    const parsed = characterMediaSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character media summary validation failed:', prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
