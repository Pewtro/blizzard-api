import {
  characterCollectionDecor,
  characterCollectionsIndex,
  characterHeirloomsCollectionSummary,
  characterMountsCollectionSummary,
  characterPetsCollectionSummary,
  characterToysCollectionSummary,
  characterTransmogCollectionSummary,
} from '@blizzard-api/wow/character-collections';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import {
  characterCollectionDecorResponseSchema,
  characterCollectionsIndexResponseSchema,
  characterHeirloomsCollectionSummaryResponseSchema,
  characterMountsCollectionSummaryResponseSchema,
  characterPetsCollectionSummaryResponseSchema,
  characterToysCollectionSummaryResponseSchema,
  characterTransmogCollectionSummaryResponseSchema,
} from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-collections integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates collections indices', async ({ expect }) => {
    const {
      name: indexName,
      realm: indexRealm,
      response: index,
    } = await requestWithRandomWowCharacter(({ name, realm }) =>
      client.sendRequest(characterCollectionsIndex(realm, name)),
    );
    const parsedIndex = characterCollectionsIndexResponseSchema.safeParse(index);
    if (!parsedIndex.success) {
      console.error(
        'Character collections index validation failed for',
        indexRealm,
        indexName,
        prettifyError(parsedIndex.error),
      );
    }
    expect(parsedIndex.success).toBe(true);
  });

  test('validates decor collection summary', async ({ expect }) => {
    const {
      name,
      realm,
      response: decor,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterCollectionDecor(characterRealm, characterName)),
    );
    const parsedDecor = characterCollectionDecorResponseSchema.safeParse(decor);
    if (!parsedDecor.success) {
      console.error('Character decor collection validation failed for', realm, name, prettifyError(parsedDecor.error));
    }
    expect(parsedDecor.success).toBe(true);
  });

  test('validates heirlooms collection summary', async ({ expect }) => {
    const {
      name,
      realm,
      response: heirlooms,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterHeirloomsCollectionSummary(characterRealm, characterName)),
    );
    const parsedHeirlooms = characterHeirloomsCollectionSummaryResponseSchema.safeParse(heirlooms);
    if (!parsedHeirlooms.success) {
      console.error(
        'Character heirlooms collection validation failed for',
        realm,
        name,
        prettifyError(parsedHeirlooms.error),
      );
    }
    expect(parsedHeirlooms.success).toBe(true);
  });

  test('validates mounts collection summary', async ({ expect }) => {
    const {
      name,
      realm,
      response: mounts,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterMountsCollectionSummary(characterRealm, characterName)),
    );
    const parsedMounts = characterMountsCollectionSummaryResponseSchema.safeParse(mounts);
    if (!parsedMounts.success) {
      console.error(
        'Character mounts collection validation failed for',
        realm,
        name,
        prettifyError(parsedMounts.error),
      );
    }
    expect(parsedMounts.success).toBe(true);
  });

  test('validates pets collection summary', async ({ expect }) => {
    const {
      name,
      realm,
      response: pets,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterPetsCollectionSummary(characterRealm, characterName)),
    );
    const parsedPets = characterPetsCollectionSummaryResponseSchema.safeParse(pets);
    if (!parsedPets.success) {
      console.error('Character pets collection validation failed for', realm, name, prettifyError(parsedPets.error));
    }
    expect(parsedPets.success).toBe(true);
  });

  test('validates toys collection summary', async ({ expect }) => {
    const {
      name,
      realm,
      response: toys,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterToysCollectionSummary(characterRealm, characterName)),
    );
    const parsedToys = characterToysCollectionSummaryResponseSchema.safeParse(toys);
    if (!parsedToys.success) {
      console.error('Character toys collection validation failed for', realm, name, prettifyError(parsedToys.error));
    }
    expect(parsedToys.success).toBe(true);
  });

  test('validates transmog collection summary', async ({ expect }) => {
    const {
      name,
      realm,
      response: transmog,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterTransmogCollectionSummary(characterRealm, characterName)),
    );
    const parsedTransmog = characterTransmogCollectionSummaryResponseSchema.safeParse(transmog);
    if (!parsedTransmog.success) {
      console.error(
        'Character transmog collection validation failed for',
        realm,
        name,
        prettifyError(parsedTransmog.error),
      );
    }
    expect(parsedTransmog.success).toBe(true);
  });
});
