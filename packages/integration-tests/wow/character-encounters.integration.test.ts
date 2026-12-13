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
    const { response: encounters } = await requestWithRandomWowCharacter(({ name, realm }) =>
      client.sendRequest(characterEncountersSummary(realm, name)),
    );
    const parsed = characterEncountersSummaryResponseSchema.safeParse(encounters);
    if (!parsed.success) {
      console.error('Character encounters validation failed:', prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);

    // Validate dungeons and raids endpoints referenced by the summary
    const { response: dungeons } = await requestWithRandomWowCharacter(({ name, realm }) =>
      client.sendRequest(characterDungeons(realm, name)),
    );
    const parsedDungeons = characterDungeonsResponseSchema.safeParse(dungeons);
    if (!parsedDungeons.success) {
      console.error('Character dungeons validation failed:', prettifyError(parsedDungeons.error));
    }
    expect(parsedDungeons.success).toBe(true);

    const { response: raids } = await requestWithRandomWowCharacter(({ name, realm }) =>
      client.sendRequest(characterRaids(realm, name)),
    );
    const parsedRaids = characterRaidsResponseSchema.safeParse(raids);
    if (!parsedRaids.success) {
      console.error('Character raids validation failed:', prettifyError(parsedRaids.error));
    }
    expect(parsedRaids.success).toBe(true);
  });
});
