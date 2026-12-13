import { characterProfileStatus, characterProfileSummary } from '@blizzard-api/classic-wow/character-profile';
import { guildRoster } from '@blizzard-api/classic-wow/guild';
import { describe, test, expect as vitestExpect } from 'vitest';
import { prettifyError } from 'zod';
import { characterProfileSummaryResponseSchema } from '../../../generated/schemas/classic-wow';
import { guildRosterResponseSchema } from '../../../generated/schemas/classic-wow/guild';
import { characterProfileStatusResponseSchema } from '../../../generated/schemas/wow';
import { getIntegrationTestClient } from '../utils/client';
import { getRandomSample } from '../utils/random';

describe('classic-wow character profile integration', async () => {
  const client = await getIntegrationTestClient();
  const realm = 'shekzeer';
  const character = 'putro';
  test('fetches profile summary', async ({ expect }) => {
    const resp = await client.sendRequest(characterProfileSummary('profile-classic', realm, character));
    const parsed = characterProfileSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character profile summary validation failed:', realm, character, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });

  test('fetches profile status', async ({ expect }) => {
    const resp = await client.sendRequest(characterProfileStatus('profile-classic', realm, character));
    const parsedStatus = characterProfileStatusResponseSchema.safeParse(resp);
    if (!parsedStatus.success) {
      console.error('Character profile status validation failed:', realm, character, prettifyError(parsedStatus.error));
    }
    expect(parsedStatus.success).toBe(true);
  });
});

describe('classic-wow character profile integration for classic anniversary', async () => {
  const client = await getIntegrationTestClient();
  const realm = 'thunderstrike';
  const character = 'kytahela';
  test('fetches profile summary', async ({ expect }) => {
    const resp = await client.sendRequest(characterProfileSummary('profile-classicann', realm, character));
    const parsed = characterProfileSummaryResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Character profile summary validation failed:', realm, character, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });

  test('fetches profile status', async ({ expect }) => {
    const resp = await client.sendRequest(characterProfileStatus('profile-classicann', realm, character));
    const parsedStatus = characterProfileStatusResponseSchema.safeParse(resp);
    if (!parsedStatus.success) {
      console.error('Character profile status validation failed:', realm, character, prettifyError(parsedStatus.error));
    }
    expect(parsedStatus.success).toBe(true);
  });
});

describe('classic-wow random character profile smoke tests', async () => {
  const client = await getIntegrationTestClient();

  test.each([
    { guild: 'raid-drømmen', namespace: 'profile-classic', realm: 'shekzeer' },
    { guild: 'the-legacy', namespace: 'profile-classicann', realm: 'thunderstrike' },
  ] as const)('validates sampled profiles from $namespace guilds', async ({ guild, namespace, realm }) => {
    const roster = await client.sendRequest(guildRoster(namespace, realm, guild));
    const parsedRoster = guildRosterResponseSchema.safeParse(roster);
    if (!parsedRoster.success) {
      console.error(
        'Classic guild roster validation failed:',
        namespace,
        realm,
        guild,
        prettifyError(parsedRoster.error),
      );
    }
    vitestExpect(parsedRoster.success).toBe(true);
    if (!parsedRoster.success) return;

    const sampledMembers = getRandomSample(parsedRoster.data.members, 5);
    let validatedProfiles = 0;
    for (const { character } of sampledMembers) {
      let response: unknown;
      try {
        response = await client.sendRequest(characterProfileSummary(namespace, character.realm.slug, character.name));
      } catch (error) {
        const status = (error as { response?: { status?: number } }).response?.status;
        if (status === 404) continue;
        throw error;
      }

      const parsedProfile = characterProfileSummaryResponseSchema.safeParse(response);
      if (!parsedProfile.success) {
        console.error(
          'Sampled classic character profile validation failed:',
          namespace,
          character.realm.slug,
          character.name,
          prettifyError(parsedProfile.error),
        );
      }
      vitestExpect(parsedProfile.success).toBe(true);
      validatedProfiles++;
    }

    vitestExpect(validatedProfiles).toBeGreaterThan(0);
  });
});
