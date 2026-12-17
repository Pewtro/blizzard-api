import { characterProfileSummary as classicCharacterProfileSummary } from '@blizzard-api/classic-wow/character-profile';
import { guildRoster as classicGuildRoster } from '@blizzard-api/classic-wow/guild';
import {
  characterProfileSummary as foreverCharacterProfileSummary,
  guildRoster as foreverGuildRoster,
} from '@blizzard-api/wow-forever';
import { characterProfileSummary as wowCharacterProfileSummary } from '@blizzard-api/wow/character-profile';
import { guildRoster as wowGuildRoster } from '@blizzard-api/wow/guild';
import { guildRosterResponseSchema as classicGuildRosterResponseSchema } from '../../../generated/schemas/classic-wow/guild';
import { guildRosterResponseSchema as foreverGuildRosterResponseSchema } from '../../../generated/schemas/wow-forever/guild';
import { guildRosterResponseSchema as wowGuildRosterResponseSchema } from '../../../generated/schemas/wow/guild';
import { getIntegrationTestClient } from './client';
import { getRandomItem, getRandomSample } from './random';

export interface WowCharacterFixture {
  classId?: number;
  name: string;
  realm: string;
}

export interface WowForeverCharacterFixture {
  classId?: number;
  name: string;
  surname: string;
}

type ClassicNamespace = 'profile-classic' | 'profile-classicann';

const classicGuilds: Record<ClassicNamespace, { name: string; realm: string }> = {
  'profile-classic': { name: 'raid-drømmen', realm: 'shekzeer' },
  'profile-classicann': { name: 'the-legacy', realm: 'thunderstrike' },
};
const retailGuilds = [
  { name: 'pure', realm: 'turalyon' },
  { name: 'phoenix', realm: 'silvermoon' },
] as const;
const wowForeverGuilds = ['skademaskinen', 'teamraiddrømmen', 'numen'] as const;

const rosterPromises = new Map<string, Promise<unknown>>();
const reachableProfileCount = 8;
const candidateSearchLimit = 30;
const retailFallback: WowCharacterFixture = { classId: 3, name: 'putro', realm: 'laughing-skull' };
const classicFallbacks: Record<ClassicNamespace, Array<WowCharacterFixture>> = {
  'profile-classic': [{ classId: 3, name: 'putro', realm: 'shekzeer' }],
  'profile-classicann': [
    { name: 'kytahela', realm: 'thunderstrike' },
    { name: 'ordben', realm: 'spineshatter' },
  ],
};

/**
 * Select a random accessible character from a live retail WoW guild roster.
 * @param classId Optionally restrict selection to a playable class ID.
 * @returns A randomly selected character fixture.
 */
export const getRandomWowCharacter = async (classId?: number): Promise<WowCharacterFixture> => {
  const key = `retail-wow:${classId ?? 'any'}`;
  const roster = await getCachedRoster(key, () => loadWowRoster(classId));
  return selectCharacter(roster, classId, 'retail WoW');
};

/**
 * Request a retail character endpoint using a random reachable profile, retrying stale roster entries.
 * @param request A request using the selected character.
 * @param classId Optionally restrict selection to a playable class ID.
 * @returns The selected character and endpoint response.
 */
export const requestWithRandomWowCharacter = async <T>(
  request: (character: WowCharacterFixture) => Promise<T>,
  classId?: number,
): Promise<WowCharacterFixture & { response: T }> => {
  const key = `retail-wow:${classId ?? 'any'}`;
  const roster = await getCachedRoster(key, () => loadWowRoster(classId));
  const fallbacks = classId === undefined || classId === retailFallback.classId ? [retailFallback] : [];
  return requestFromRandomCandidates(roster, request, 'retail WoW', fallbacks);
};

/**
 * Select a random accessible character from a live Classic WoW guild roster.
 * @param namespace The Classic profile namespace to select from.
 * @param classId Optionally restrict selection to a playable class ID.
 * @returns A randomly selected character fixture.
 */
export const getRandomClassicWowCharacter = async (
  namespace: ClassicNamespace,
  classId?: number,
): Promise<WowCharacterFixture> => {
  const key = `${namespace}:${classId ?? 'any'}`;
  const roster = await getCachedRoster(key, () => loadClassicRoster(namespace, classId));
  return selectCharacter(roster, classId, namespace);
};

/**
 * Request a Classic character endpoint using a random reachable profile, retrying stale roster entries.
 * @param namespace The Classic profile namespace to select from.
 * @param request A request using the selected character.
 * @param classId Optionally restrict selection to a playable class ID.
 * @returns The selected character and endpoint response.
 */
export const requestWithRandomClassicWowCharacter = async <T>(
  namespace: ClassicNamespace,
  request: (character: WowCharacterFixture) => Promise<T>,
  classId?: number,
): Promise<WowCharacterFixture & { response: T }> => {
  const key = `${namespace}:${classId ?? 'any'}`;
  const roster = await getCachedRoster(key, () => loadClassicRoster(namespace, classId));
  const fallbacks = classicFallbacks[namespace].filter(
    (character) => classId === undefined || character.classId === classId,
  );
  return requestFromRandomCandidates(roster, request, namespace, fallbacks);
};

/**
 * Select a random accessible character from live WoW Forever guild rosters.
 * @param classId Optionally restrict selection to a playable class ID.
 * @returns A randomly selected character fixture.
 */
export const getRandomWowForeverCharacter = async (classId?: number): Promise<WowForeverCharacterFixture> => {
  const key = `wow-forever:${classId ?? 'any'}`;
  const roster = await getCachedRoster(key, () => loadWowForeverRoster(classId));
  return selectCharacter(roster, classId, 'WoW Forever');
};

/**
 * Request a WoW Forever character endpoint using a random reachable profile, retrying stale roster entries.
 * @param request A request using the selected character.
 * @param classId Optionally restrict selection to a playable class ID.
 * @returns The selected character and endpoint response.
 */
export const requestWithRandomWowForeverCharacter = async <T>(
  request: (character: WowForeverCharacterFixture) => Promise<T>,
  classId?: number,
): Promise<WowForeverCharacterFixture & { response: T }> => {
  const key = `wow-forever:${classId ?? 'any'}`;
  const roster = await getCachedRoster(key, () => loadWowForeverRoster(classId));
  return requestFromRandomCandidates(roster, request, 'WoW Forever');
};

const getCachedRoster = <T>(key: string, load: () => Promise<T>): Promise<T> => {
  const cached = rosterPromises.get(key);
  if (cached) {
    return cached as Promise<T>;
  }

  const pending = load();
  rosterPromises.set(key, pending);
  return pending;
};

const loadWowRoster = async (classId?: number): Promise<Array<WowCharacterFixture>> => {
  const client = await getIntegrationTestClient();
  const candidateGroups = await Promise.all(
    retailGuilds.map(async ({ name, realm }) => {
      const response = await client.sendRequest(wowGuildRoster(realm, name));
      const parsed = wowGuildRosterResponseSchema.safeParse(response);
      if (!parsed.success) {
        throw new Error(`Could not select a retail WoW character from ${realm}/${name}: ${parsed.error.message}`);
      }

      return parsed.data.members.map(({ character }) => ({
        classId: character.playable_class.id,
        name: character.name,
        realm: character.realm.slug,
      }));
    }),
  );
  const candidates = candidateGroups.flat();
  const filtered = filterClass(candidates, classId);
  return findReachableProfiles(filtered, async ({ name, realm }) =>
    client.sendRequest(wowCharacterProfileSummary(realm, name)),
  );
};

const loadClassicRoster = async (
  namespace: ClassicNamespace,
  classId?: number,
): Promise<Array<WowCharacterFixture>> => {
  const client = await getIntegrationTestClient();
  const guild = classicGuilds[namespace];
  const response = await client.sendRequest(classicGuildRoster(namespace, guild.realm, guild.name));
  const parsed = classicGuildRosterResponseSchema.safeParse(response);
  if (!parsed.success) {
    throw new Error(`Could not select a ${namespace} character: ${parsed.error.message}`);
  }

  const candidates = parsed.data.members.map(({ character }) => ({
    classId: character.playable_class.id,
    name: character.name,
    realm: character.realm.slug,
  }));
  const filtered = filterClass(candidates, classId);
  return findReachableProfiles(filtered, async ({ name, realm }) =>
    client.sendRequest(classicCharacterProfileSummary(namespace, realm, name)),
  );
};

const loadWowForeverRoster = async (classId?: number): Promise<Array<WowForeverCharacterFixture>> => {
  const client = await getIntegrationTestClient();
  const candidateGroups = await Promise.all(
    wowForeverGuilds.map(async (guildSlug) => {
      const response = await client.sendRequest(foreverGuildRoster(guildSlug));
      const parsed = foreverGuildRosterResponseSchema.safeParse(response);
      if (!parsed.success) {
        throw new Error(`Could not select a WoW Forever character from ${guildSlug}: ${parsed.error.message}`);
      }

      return parsed.data.members.map(({ character }) => ({
        classId: character.playable_class.id,
        name: character.name,
        surname: character.surname,
      }));
    }),
  );
  const filtered = filterClass(candidateGroups.flat(), classId);
  return findReachableProfiles(filtered, async ({ name, surname }) =>
    client.sendRequest(foreverCharacterProfileSummary(name, surname)),
  );
};

const filterClass = <T extends { classId?: number }>(characters: ReadonlyArray<T>, classId?: number): Array<T> =>
  classId === undefined ? [...characters] : characters.filter((character) => character.classId === classId);

const findReachableProfiles = async <T>(
  candidates: ReadonlyArray<T>,
  request: (candidate: T) => Promise<unknown>,
): Promise<Array<T>> => {
  const accessible: Array<T> = [];
  for (const candidate of getRandomSample(candidates, candidateSearchLimit)) {
    try {
      await request(candidate);
      accessible.push(candidate);
      if (accessible.length === reachableProfileCount) break;
    } catch (error) {
      const status = (error as { response?: { status?: number } }).response?.status;
      if (status !== 404) throw error;
    }
  }

  if (accessible.length === 0) {
    const checkedCount = Math.min(candidateSearchLimit, candidates.length);
    throw new Error(`No accessible character profiles found after checking ${checkedCount} candidates.`);
  }

  return accessible;
};

const requestFromRandomCandidates = async <T, C>(
  candidates: ReadonlyArray<C>,
  request: (candidate: C) => Promise<T>,
  source: string,
  fallbacks: ReadonlyArray<C> = [],
): Promise<C & { response: T }> => {
  let notFoundError: unknown;
  for (const candidate of [...getRandomSample(candidates, candidates.length), ...fallbacks]) {
    try {
      return { ...candidate, response: await request(candidate) };
    } catch (error) {
      const status = (error as { response?: { status?: number } }).response?.status;
      if (status !== 404) throw error;
      notFoundError = error;
    }
  }

  if (notFoundError instanceof Error) throw notFoundError;
  throw new Error(`No reachable character candidates found in ${source} rosters.`);
};

const selectCharacter = <T extends { classId?: number }>(
  characters: ReadonlyArray<T>,
  classId: number | undefined,
  source: string,
): T => {
  const candidates = filterClass(characters, classId);
  const character = getRandomItem(candidates);
  if (!character) {
    const classLabel = classId === undefined ? '' : `class ${classId} `;
    throw new Error(`No ${classLabel}characters found in ${source} rosters.`);
  }

  return character;
};
