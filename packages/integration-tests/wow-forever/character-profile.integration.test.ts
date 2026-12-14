import {
  characterAchievementsSummary,
  characterAchievementStatistics,
  characterAppearanceSummary,
  characterCollectionsIndex,
  characterCompletedQuests,
  characterDungeons,
  characterEncountersSummary,
  characterEquipmentSummary,
  characterHeirloomsCollectionSummary,
  characterHunterPetsSummary,
  characterMediaSummary,
  characterMountsCollectionSummary,
  characterMythicKeystoneProfileIndex,
  characterPetsCollectionSummary,
  characterProfessionsSummary,
  characterProfileStatus,
  characterProfileSummary,
  characterPvpSummary,
  characterQuests,
  characterRaids,
  characterReputationsSummary,
  characterSpecializationsSummary,
  characterStatisticsSummary,
  characterTitlesSummary,
  characterToysCollectionSummary,
  characterTransmogCollectionSummary,
} from '@blizzard-api/wow-forever';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import {
  characterAchievementsSummaryResponseSchema,
  characterAchievementStatisticsResponseSchema,
  characterAppearanceResponseSchema,
  characterCollectionsIndexResponseSchema,
  characterCompletedQuestsResponseSchema,
  characterDungeonsResponseSchema,
  characterEncountersSummaryResponseSchema,
  characterEquipmentSummaryResponseSchema,
  characterHeirloomsCollectionSummaryResponseSchema,
  characterHunterPetsSummaryResponseSchema,
  characterMediaSummaryResponseSchema,
  characterMountsCollectionSummaryResponseSchema,
  characterMythicKeystoneProfileIndexResponseSchema,
  characterPetsCollectionSummaryResponseSchema,
  characterProfessionsSummaryResponseSchema,
  characterProfileStatusResponseSchema,
  characterProfileSummaryResponseSchema,
  characterPvpSummaryResponseSchema,
  characterQuestsResponseSchema,
  characterRaidsResponseSchema,
  characterReputationsSummaryResponseSchema,
  characterSpecializationsSummaryResponseSchema,
  characterStatisticsSummaryResponseSchema,
  characterTitlesSummaryResponseSchema,
  characterToysCollectionSummaryResponseSchema,
  characterTransmogCollectionSummaryResponseSchema,
} from '../../../generated/schemas/wow-forever';
import { getRandomWowForeverCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow-forever character profile integration', async () => {
  const client = await getIntegrationTestClient();
  const character = await getRandomWowForeverCharacter();
  const hunter = await getRandomWowForeverCharacter(3);

  test('validates the character profile summary and status', async ({ expect }) => {
    const summary = await client.sendRequest(characterProfileSummary(character.name, character.surname));
    const parsedSummary = characterProfileSummaryResponseSchema.safeParse(summary);
    if (!parsedSummary.success) {
      console.error(
        `Character profile summary validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedSummary.error),
      );
    }
    expect(parsedSummary.success).toBe(true);

    const status = await client.sendRequest(characterProfileStatus(character.name, character.surname));
    const parsedStatus = characterProfileStatusResponseSchema.safeParse(status);
    if (!parsedStatus.success) {
      console.error(
        `Character profile status validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedStatus.error),
      );
    }
    expect(parsedStatus.success).toBe(true);
    expect(parsedStatus.data?.id).toBe(parsedSummary.data?.id);
  });

  test('validates the character achievements and statistics', async ({ expect }) => {
    const achievements = await client.sendRequest(characterAchievementsSummary(character.name, character.surname));
    const parsedAchievements = characterAchievementsSummaryResponseSchema.safeParse(achievements);
    if (!parsedAchievements.success) {
      console.error(
        `Character achievements validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedAchievements.error),
      );
    }
    expect(parsedAchievements.success).toBe(true);

    const statistics = await client.sendRequest(characterAchievementStatistics(character.name, character.surname));
    const parsedStatistics = characterAchievementStatisticsResponseSchema.safeParse(statistics);
    if (!parsedStatistics.success) {
      console.error(
        `Character achievement statistics validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedStatistics.error),
      );
    }
    expect(parsedStatistics.success).toBe(true);
  });

  test('validates the character appearance and media', async ({ expect }) => {
    const appearance = await client.sendRequest(characterAppearanceSummary(character.name, character.surname));
    const parsedAppearance = characterAppearanceResponseSchema.safeParse(appearance);
    if (!parsedAppearance.success) {
      console.error(
        `Character appearance validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedAppearance.error),
      );
    }
    expect(parsedAppearance.success).toBe(true);

    const media = await client.sendRequest(characterMediaSummary(character.name, character.surname));
    const parsedMedia = characterMediaSummaryResponseSchema.safeParse(media);
    if (!parsedMedia.success) {
      console.error(
        `Character media validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedMedia.error),
      );
    }
    expect(parsedMedia.success).toBe(true);
  });

  test('validates the character collections', async ({ expect }) => {
    const index = await client.sendRequest(characterCollectionsIndex(character.name, character.surname));
    const parsedIndex = characterCollectionsIndexResponseSchema.safeParse(index);
    if (!parsedIndex.success) {
      console.error(
        `Character collections index validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedIndex.error),
      );
    }
    expect(parsedIndex.success).toBe(true);

    const heirlooms = await client.sendRequest(characterHeirloomsCollectionSummary(character.name, character.surname));
    const parsedHeirlooms = characterHeirloomsCollectionSummaryResponseSchema.safeParse(heirlooms);
    if (!parsedHeirlooms.success) {
      console.error(
        `Character heirlooms validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedHeirlooms.error),
      );
    }
    expect(parsedHeirlooms.success).toBe(true);

    const mounts = await client.sendRequest(characterMountsCollectionSummary(character.name, character.surname));
    const parsedMounts = characterMountsCollectionSummaryResponseSchema.safeParse(mounts);
    if (!parsedMounts.success) {
      console.error(
        `Character mounts validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedMounts.error),
      );
    }
    expect(parsedMounts.success).toBe(true);

    const pets = await client.sendRequest(characterPetsCollectionSummary(character.name, character.surname));
    const parsedPets = characterPetsCollectionSummaryResponseSchema.safeParse(pets);
    if (!parsedPets.success) {
      console.error(
        `Character pets validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedPets.error),
      );
    }
    expect(parsedPets.success).toBe(true);

    const toys = await client.sendRequest(characterToysCollectionSummary(character.name, character.surname));
    const parsedToys = characterToysCollectionSummaryResponseSchema.safeParse(toys);
    if (!parsedToys.success) {
      console.error(
        `Character toys validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedToys.error),
      );
    }
    expect(parsedToys.success).toBe(true);

    const transmogs = await client.sendRequest(characterTransmogCollectionSummary(character.name, character.surname));
    const parsedTransmogs = characterTransmogCollectionSummaryResponseSchema.safeParse(transmogs);
    if (!parsedTransmogs.success) {
      console.error(
        `Character transmogs validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedTransmogs.error),
      );
    }
    expect(parsedTransmogs.success).toBe(true);
  });

  test('validates the character encounters', async ({ expect }) => {
    const encounters = await client.sendRequest(characterEncountersSummary(character.name, character.surname));
    const parsedEncounters = characterEncountersSummaryResponseSchema.safeParse(encounters);
    if (!parsedEncounters.success) {
      console.error(
        `Character encounters validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedEncounters.error),
      );
    }
    expect(parsedEncounters.success).toBe(true);

    const dungeons = await client.sendRequest(characterDungeons(character.name, character.surname));
    const parsedDungeons = characterDungeonsResponseSchema.safeParse(dungeons);
    if (!parsedDungeons.success) {
      console.error(
        `Character dungeons validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedDungeons.error),
      );
    }
    expect(parsedDungeons.success).toBe(true);

    const raids = await client.sendRequest(characterRaids(character.name, character.surname));
    const parsedRaids = characterRaidsResponseSchema.safeParse(raids);
    if (!parsedRaids.success) {
      console.error(
        `Character raids validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedRaids.error),
      );
    }
    expect(parsedRaids.success).toBe(true);
  });

  test('validates the character equipment and statistics', async ({ expect }) => {
    const equipment = await client.sendRequest(characterEquipmentSummary(character.name, character.surname));
    const parsedEquipment = characterEquipmentSummaryResponseSchema.safeParse(equipment);
    if (!parsedEquipment.success) {
      console.error(
        `Character equipment validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedEquipment.error),
      );
    }
    expect(parsedEquipment.success).toBe(true);

    const statistics = await client.sendRequest(characterStatisticsSummary(character.name, character.surname));
    const parsedStatistics = characterStatisticsSummaryResponseSchema.safeParse(statistics);
    if (!parsedStatistics.success) {
      console.error(
        `Character statistics validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedStatistics.error),
      );
    }
    expect(parsedStatistics.success).toBe(true);
  });

  test('validates the hunter pets of a hunter character', async ({ expect }) => {
    const summary = await client.sendRequest(characterProfileSummary(hunter.name, hunter.surname));
    const parsedSummary = characterProfileSummaryResponseSchema.safeParse(summary);
    if (!parsedSummary.success) {
      console.error(
        `Hunter profile summary validation failed for ${hunter.name} ${hunter.surname}:`,
        prettifyError(parsedSummary.error),
      );
    }
    expect(parsedSummary.success).toBe(true);
    expect(parsedSummary.data?.hunter_pets).toBeDefined();

    const hunterPets = await client.sendRequest(characterHunterPetsSummary(hunter.name, hunter.surname));
    const parsedHunterPets = characterHunterPetsSummaryResponseSchema.safeParse(hunterPets);
    if (!parsedHunterPets.success) {
      console.error(
        `Character hunter pets validation failed for ${hunter.name} ${hunter.surname}:`,
        prettifyError(parsedHunterPets.error),
      );
    }
    expect(parsedHunterPets.success).toBe(true);
  });

  test('validates the character mythic keystone profile, professions and PvP summary', async ({ expect }) => {
    const keystone = await client.sendRequest(characterMythicKeystoneProfileIndex(character.name, character.surname));
    const parsedKeystone = characterMythicKeystoneProfileIndexResponseSchema.safeParse(keystone);
    if (!parsedKeystone.success) {
      console.error(
        `Character mythic keystone profile validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedKeystone.error),
      );
    }
    expect(parsedKeystone.success).toBe(true);

    const professions = await client.sendRequest(characterProfessionsSummary(character.name, character.surname));
    const parsedProfessions = characterProfessionsSummaryResponseSchema.safeParse(professions);
    if (!parsedProfessions.success) {
      console.error(
        `Character professions validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedProfessions.error),
      );
    }
    expect(parsedProfessions.success).toBe(true);

    const pvp = await client.sendRequest(characterPvpSummary(character.name, character.surname));
    const parsedPvp = characterPvpSummaryResponseSchema.safeParse(pvp);
    if (!parsedPvp.success) {
      console.error(
        `Character PvP summary validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedPvp.error),
      );
    }
    expect(parsedPvp.success).toBe(true);
  });

  test('validates the character quests', async ({ expect }) => {
    const quests = await client.sendRequest(characterQuests(character.name, character.surname));
    const parsedQuests = characterQuestsResponseSchema.safeParse(quests);
    if (!parsedQuests.success) {
      console.error(
        `Character quests validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedQuests.error),
      );
    }
    expect(parsedQuests.success).toBe(true);

    const completed = await client.sendRequest(characterCompletedQuests(character.name, character.surname));
    const parsedCompleted = characterCompletedQuestsResponseSchema.safeParse(completed);
    if (!parsedCompleted.success) {
      console.error(
        `Character completed quests validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedCompleted.error),
      );
    }
    expect(parsedCompleted.success).toBe(true);
  });

  test('validates the character reputations, specializations and titles', async ({ expect }) => {
    const reputations = await client.sendRequest(characterReputationsSummary(character.name, character.surname));
    const parsedReputations = characterReputationsSummaryResponseSchema.safeParse(reputations);
    if (!parsedReputations.success) {
      console.error(
        `Character reputations validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedReputations.error),
      );
    }
    expect(parsedReputations.success).toBe(true);

    const specializations = await client.sendRequest(
      characterSpecializationsSummary(character.name, character.surname),
    );
    const parsedSpecializations = characterSpecializationsSummaryResponseSchema.safeParse(specializations);
    if (!parsedSpecializations.success) {
      console.error(
        `Character specializations validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedSpecializations.error),
      );
    }
    expect(parsedSpecializations.success).toBe(true);

    const titles = await client.sendRequest(characterTitlesSummary(character.name, character.surname));
    const parsedTitles = characterTitlesSummaryResponseSchema.safeParse(titles);
    if (!parsedTitles.success) {
      console.error(
        `Character titles validation failed for ${character.name} ${character.surname}:`,
        prettifyError(parsedTitles.error),
      );
    }
    expect(parsedTitles.success).toBe(true);
  });
});
