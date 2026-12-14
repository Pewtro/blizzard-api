import { characterCompletedQuests, characterQuests } from '@blizzard-api/wow/character-quests';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import { characterCompletedQuestsResponseSchema, characterQuestsResponseSchema } from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-quests integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character quests', async ({ expect }) => {
    const {
      name,
      realm,
      response: resp,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterQuests(characterRealm, characterName)),
    );
    const parsed = characterQuestsResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character quests validation failed for', realm, name, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });

  test('validates completed quests', async ({ expect }) => {
    const {
      name,
      realm,
      response: completed,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterCompletedQuests(characterRealm, characterName)),
    );
    const parsedCompleted = characterCompletedQuestsResponseSchema.safeParse(completed);
    if (!parsedCompleted.success) {
      console.error(
        'Character completed quests validation failed for',
        realm,
        name,
        prettifyError(parsedCompleted.error),
      );
    }
    expect(parsedCompleted.success).toBe(true);
  });
});
