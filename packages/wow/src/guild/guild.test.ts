import { describe, expect, test } from 'vitest';
import { guild, guildAchievements, guildActivity, guildRoster } from './index';

describe('guild', () => {
  test('should return the correct resource for guild', () => {
    const realmSlug = 'Realm';
    const nameSlug = 'Guild-Name';

    const result = guild(realmSlug, nameSlug);

    expect(result.namespace).toBe('profile');
    expect(result.path).toBe('/data/wow/guild/realm/guild-name');
  });

  test('should return the correct resource for guildActivity', () => {
    const realmSlug = 'Realm';
    const nameSlug = 'Guild-Name';

    const result = guildActivity(realmSlug, nameSlug);

    expect(result.namespace).toBe('profile');
    expect(result.path).toBe('/data/wow/guild/realm/guild-name/activity');
  });

  test('should return the correct resource for guildAchievements', () => {
    const realmSlug = 'Realm';
    const nameSlug = 'Guild-Name';

    const result = guildAchievements(realmSlug, nameSlug);

    expect(result.namespace).toBe('profile');
    expect(result.path).toBe('/data/wow/guild/realm/guild-name/achievements');
  });

  test('should return the correct resource for guildRoster', () => {
    const realmSlug = 'Realm';
    const nameSlug = 'Guild-Name';

    const result = guildRoster(realmSlug, nameSlug);

    expect(result.namespace).toBe('profile');
    expect(result.path).toBe('/data/wow/guild/realm/guild-name/roster');
  });
});
