import { wowGuildBasePath } from '@blizzard-api/core';
import type { ProfileClassicNamespaces, Resource } from '@blizzard-api/core';
import type {
  GuildAchievementsClassicEraResponse,
  GuildAchievementsResponse,
  GuildActivityResponse,
  GuildResponse,
  GuildRosterResponse,
} from './types';

/**
 * @param namespace The namespace to use. See {@link ProfileClassicNamespaces}.
 * @param realmSlug The slug of the realm.
 * @param nameSlug The lowercase name of the guild.
 * @returns a single guild by its name and realm.
 */
export function guild(
  namespace: ProfileClassicNamespaces,
  realmSlug: string,
  nameSlug: string,
): Resource<GuildResponse> {
  return {
    namespace,
    path: `${wowGuildBasePath}/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(nameSlug.toLowerCase())}`,
  };
}

/**
 * @param namespace The namespace to use. See {@link ProfileClassicNamespaces}.
 * @param realmSlug The slug of the realm.
 * @param nameSlug The lowercase name of the guild.
 * @returns a single guild's achievements by name and realm.
 */
export function guildAchievements<T extends ProfileClassicNamespaces>(
  namespace: T,
  realmSlug: string,
  nameSlug: string,
): Resource<
  T extends 'profile-classic1x' | 'profile-classicann' ? GuildAchievementsClassicEraResponse : GuildAchievementsResponse
> {
  return {
    namespace,
    path: `${wowGuildBasePath}/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(nameSlug.toLowerCase())}/achievements`,
  };
}

/**
 * @param namespace The namespace to use. See {@link ProfileClassicNamespaces}.
 * @param realmSlug The slug of the realm.
 * @param nameSlug The lowercase name of the guild.
 * @returns a single guild's activity by name and realm.
 */
export function guildActivity(
  namespace: ProfileClassicNamespaces,
  realmSlug: string,
  nameSlug: string,
): Resource<GuildActivityResponse> {
  return {
    namespace,
    path: `${wowGuildBasePath}/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(nameSlug.toLowerCase())}/activity`,
  };
}

/**
 * @param namespace The namespace to use. See {@link ProfileClassicNamespaces}.
 * @param realmSlug The slug of the realm.
 * @param nameSlug The lowercase name of the guild.
 * @returns a single guild's roster by its name and realm.
 */
export function guildRoster(
  namespace: ProfileClassicNamespaces,
  realmSlug: string,
  nameSlug: string,
): Resource<GuildRosterResponse> {
  return {
    namespace,
    path: `${wowGuildBasePath}/${encodeURIComponent(realmSlug.toLowerCase())}/${encodeURIComponent(nameSlug.toLowerCase())}/roster`,
  };
}
