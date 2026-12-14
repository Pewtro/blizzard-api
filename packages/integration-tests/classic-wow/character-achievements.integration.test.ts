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
    const {
      name: summaryName,
      realm: summaryRealm,
      response: summary,
    } = await requestWithRandomClassicWowCharacter(
      'profile-classic',
      ({ name: characterName, realm: characterRealm }) =>
        client.sendRequest(characterAchievementsSummary('profile-classic', characterRealm, characterName)),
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
    } = await requestWithRandomClassicWowCharacter(
      'profile-classic',
      ({ name: characterName, realm: characterRealm }) =>
        client.sendRequest(characterAchievementStatistics('profile-classic', characterRealm, characterName)),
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
