import { characterEquipmentSummary } from '@blizzard-api/classic-wow/character-equipment';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterEquipmentSummaryResponseSchema } from '../../../generated/schemas/classic-wow';
import { requestWithRandomClassicWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('classic-wow character equipment integration', async () => {
  const client = await getIntegrationTestClient();
  test('fetches equipment summary for a character', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomClassicWowCharacter(
      'profile-classic',
      ({ name: characterName, realm: characterRealm }) =>
        client.sendRequest(characterEquipmentSummary('profile-classic', characterRealm, characterName)),
    );
    const parsed = characterEquipmentSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character equipment summary validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
  test('fetches equipment summary for a character on classic anniversary', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomClassicWowCharacter(
      'profile-classicann',
      ({ name: characterName, realm: characterRealm }) =>
        client.sendRequest(characterEquipmentSummary('profile-classicann', characterRealm, characterName)),
    );
    const parsed = characterEquipmentSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character equipment summary validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
