import {
  characterAchievementsSummary,
  characterAchievementStatistics,
} from '@blizzard-api/classic-wow/character-achievements';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import {
  characterAchievementsSummaryResponseSchema,
  characterAchievementStatisticsResponseSchema,
} from '../../../generated/schemas/classic-wow';
import { requestWithRandomClassicWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('classic-wow character achievements integration', async () => {
  const client = await getIntegrationTestClient();
  test('fetches achievements summary and statistics for a character', async ({ expect }) => {
    const { response: summary } = await requestWithRandomClassicWowCharacter('profile-classic', ({ name, realm }) =>
      client.sendRequest(characterAchievementsSummary('profile-classic', realm, name)),
    );
    const parsedSummary = characterAchievementsSummaryResponseSchema.safeParse(summary);
    if (!parsedSummary.success) {
      console.error('Character achievements summary validation failed:', prettifyError(parsedSummary.error));
    }
    expect(parsedSummary.success).toBe(true);

    const { response: stats } = await requestWithRandomClassicWowCharacter('profile-classic', ({ name, realm }) =>
      client.sendRequest(characterAchievementStatistics('profile-classic', realm, name)),
    );
    const parsedStats = characterAchievementStatisticsResponseSchema.safeParse(stats);
    if (!parsedStats.success) {
      console.error('Character achievement statistics validation failed:', prettifyError(parsedStats.error));
    }
    expect(parsedStats.success).toBe(true);
  });
});
