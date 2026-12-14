import { characterDungeons, characterEncountersSummary, characterRaids } from '@blizzard-api/wow/character-encounters';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import {
  characterDungeonsResponseSchema,
  characterEncountersSummaryResponseSchema,
  characterRaidsResponseSchema,
} from '../../../generated/schemas/wow';
import { requestWithRandomWowCharacter } from '../utils/characters';
import { getIntegrationTestClient } from '../utils/client';

describe('wow character-encounters integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates character encounters', async ({ expect }) => {
    const {
      name: encountersName,
      realm: encountersRealm,
      response: encounters,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterEncountersSummary(characterRealm, characterName)),
    );
    const parsed = characterEncountersSummaryResponseSchema.safeParse(encounters);
    if (!parsed.success) {
      console.error(
        'Character encounters validation failed for',
        encountersRealm,
        encountersName,
        prettifyError(parsed.error),
      );
    }
    expect(parsed.success).toBe(true);

    // Validate dungeons and raids endpoints referenced by the summary
    const {
      name: dungeonsName,
      realm: dungeonsRealm,
      response: dungeons,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterDungeons(characterRealm, characterName)),
    );
    const parsedDungeons = characterDungeonsResponseSchema.safeParse(dungeons);
    if (!parsedDungeons.success) {
      console.error(
        'Character dungeons validation failed for',
        dungeonsRealm,
        dungeonsName,
        prettifyError(parsedDungeons.error),
      );
    }
    expect(parsedDungeons.success).toBe(true);

    const {
      name: raidsName,
      realm: raidsRealm,
      response: raids,
    } = await requestWithRandomWowCharacter(({ name: characterName, realm: characterRealm }) =>
      client.sendRequest(characterRaids(characterRealm, characterName)),
    );
    const parsedRaids = characterRaidsResponseSchema.safeParse(raids);
    if (!parsedRaids.success) {
      console.error('Character raids validation failed for', raidsRealm, raidsName, prettifyError(parsedRaids.error));
    }
    expect(parsedRaids.success).toBe(true);
  });
});
