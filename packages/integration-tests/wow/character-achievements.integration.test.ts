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
    const { response: summary } = await requestWithRandomWowCharacter(({ name, realm }) =>
      client.sendRequest(characterAchievementsSummary(realm, name)),
    );
    const parsedSummary = characterAchievementsSummaryResponseSchema.safeParse(summary);
    if (!parsedSummary.success) {
      console.error('Character achievements summary validation failed:', prettifyError(parsedSummary.error));
    }
    expect(parsedSummary.success).toBe(true);

    const { response: stats } = await requestWithRandomWowCharacter(({ name, realm }) =>
      client.sendRequest(characterAchievementStatistics(realm, name)),
    );
    const parsedStats = characterAchievementStatisticsResponseSchema.safeParse(stats);
    if (!parsedStats.success) {
      console.error('Character achievement statistics validation failed:', prettifyError(parsedStats.error));
    }
    expect(parsedStats.success).toBe(true);
  });
});
