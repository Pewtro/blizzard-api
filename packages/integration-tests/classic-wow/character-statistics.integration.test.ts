import { characterStatisticsSummary } from '@blizzard-api/classic-wow/character-statistics';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterStatisticsSummaryResponseSchema } from '../../../generated/schemas/classic-wow';
import { requestWithRandomClassicWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('classic-wow character statistics integration', async () => {
  const client = await getIntegrationTestClient();

  test('fetches statistics summary for a character', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomClassicWowCharacter(
      'profile-classic',
      ({ name: characterName, realm: characterRealm }) =>
        client.sendRequest(characterStatisticsSummary('profile-classic', characterRealm, characterName)),
    );
    const parsed = characterStatisticsSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character statistics summary validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });

  test('fetches statistics summary for a character on classic anniversary', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomClassicWowCharacter(
      'profile-classicann',
      ({ name: characterName, realm: characterRealm }) =>
        client.sendRequest(characterStatisticsSummary('profile-classicann', characterRealm, characterName)),
    );
    const parsed = characterStatisticsSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character statistics summary validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
