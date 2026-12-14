import { characterAchievementsSummary, characterAchievementStatistics } from '@blizzard-api/wow/character-achievements';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import {
  characterAchievementsSummaryResponseSchema,
  characterAchievementStatisticsResponseSchema,
} from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-achievements integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character achievements summary and statistics', async ({ expect }) => {
    const {
      name: summaryName,
      realm: summaryRealm,
      response: summary,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterAchievementsSummary(characterRealm, characterName)),
    );
    const parsedSummary = characterAchievementsSummaryResponseSchema.safeParse(summary);
    if (!parsedSummary.success) {
      console.error(
        'Character achievements summary validation failed for',
        summaryRealm,
        summaryName,
        prettifyError(parsedSummary.error),
      );
    }
    expect(parsedSummary.success).toBe(true);

    const {
      name: statsName,
      realm: statsRealm,
      response: stats,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterAchievementStatistics(characterRealm, characterName)),
    );
    const parsedStats = characterAchievementStatisticsResponseSchema.safeParse(stats);
    if (!parsedStats.success) {
      console.error(
        'Character achievement statistics validation failed for',
        statsRealm,
        statsName,
        prettifyError(parsedStats.error),
      );
    }
    expect(parsedStats.success).toBe(true);
  });
});
