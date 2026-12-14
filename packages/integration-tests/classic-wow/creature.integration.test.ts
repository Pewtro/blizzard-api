import {
  creature,
  creatureDisplayMedia,
  creatureFamily,
  creatureFamilyIndex,
  creatureFamilyMedia,
  creatureSearch,
  creatureType,
  creatureTypeIndex,
} from '@blizzard-api/classic-wow/creature';
import { describe, expect, test } from 'vitest';
import { prettifyError } from 'zod';
import {
  creatureDisplayMediaResponseSchema,
  creatureFamilyIndexResponseSchema,
  creatureFamilyMediaResponseSchema,
  creatureFamilyResponseSchema,
  creatureResponseSchema,
  creatureSearchResponseSchema,
  creatureTypeIndexResponseSchema,
  creatureTypeResponseSchema,
} from '../../../generated/schemas/classic-wow';
import { getIntegrationTestClient } from '../utils/client';
import { getRandomItem } from '../utils/random';

const namespaces = ['static-classic1x', 'static-classic', 'static-classicann'] as const;

describe('classic-wow creature integration', async () => {
  const client = await getIntegrationTestClient();

  test.each(namespaces)('validates the creature and its display media for %s', async (namespace) => {
    const searchResponse = await client.sendRequest(
      creatureSearch(namespace, { _page: 1, locale: 'en_GB', name: 'wolf' }),
    );
    const parsedSearch = creatureSearchResponseSchema.safeParse(searchResponse);
    if (!parsedSearch.success) {
      console.error('Creature search validation failed:', prettifyError(parsedSearch.error));
    }
    expect(parsedSearch.success).toBe(true);

    const creatureEntry = getRandomItem(
      parsedSearch.data!.results.filter(
        (result) =>
          result.data.creature_displays.length > 0 && typeof result.data.name[client.defaults.locale] === 'string',
      ),
    );
    expect(creatureEntry).toBeDefined();
    if (!creatureEntry) return;

    const resp = await client.sendRequest(creature(namespace, creatureEntry.data.id));
    const parsed = creatureResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Creature validation failed for', namespace, creatureEntry.data.id, prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);

    // The display media uses its own id space, which the creature itself points to.
    const creatureDisplayId = getRandomItem(parsed.data!.creature_displays)!.id;
    const respMedia = await client.sendRequest(creatureDisplayMedia(namespace, creatureDisplayId));
    const parsedMedia = creatureDisplayMediaResponseSchema.safeParse(respMedia);
    if (!parsedMedia.success) {
      console.error(
        'Creature display media validation failed for',
        namespace,
        creatureDisplayId,
        prettifyError(parsedMedia.error),
      );
    }
    expect(parsedMedia.success).toBe(true);
  });

  test.each(namespaces)('validates the creature family index and details for %s', async (namespace) => {
    const resp = await client.sendRequest(creatureFamilyIndex(namespace));
    const parsed = creatureFamilyIndexResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Creature family index validation failed:', prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);

    const creatureFamilyId = getRandomItem(parsed.data!.creature_families)!.id;
    const family = await client.sendRequest(creatureFamily(namespace, creatureFamilyId));
    const parsedFamily = creatureFamilyResponseSchema.safeParse(family);
    if (!parsedFamily.success) {
      console.error(
        'Creature family detail validation failed for id',
        creatureFamilyId,
        prettifyError(parsedFamily.error),
      );
    }
    expect(parsedFamily.success).toBe(true);

    if (!family?.media) {
      return;
    }
    const media = await client.sendRequest(creatureFamilyMedia(namespace, creatureFamilyId));
    const parsedMedia = creatureFamilyMediaResponseSchema.safeParse(media);
    if (!parsedMedia.success) {
      console.error('Creature family media validation failed:', creatureFamilyId, prettifyError(parsedMedia.error));
    }
    expect(parsedMedia.success).toBe(true);
  });

  test.each(namespaces)('validates the creature type index and details for %s', async (namespace) => {
    const resp = await client.sendRequest(creatureTypeIndex(namespace));
    const parsed = creatureTypeIndexResponseSchema.safeParse(resp);
    if (!parsed.success) {
      console.error('Creature type index validation failed:', prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);

    const creatureTypeId = getRandomItem(parsed.data!.creature_types)!.id;
    const type = await client.sendRequest(creatureType(namespace, creatureTypeId));
    const parsedType = creatureTypeResponseSchema.safeParse(type);
    if (!parsedType.success) {
      console.error('Creature type detail validation failed:', creatureTypeId, prettifyError(parsedType.error));
    }
    expect(parsedType.success).toBe(true);
  });

  test.each(namespaces)('validates the creature search for %s', async (namespace) => {
    const search = await client.sendRequest(creatureSearch(namespace, { _page: 1, locale: 'en_GB', name: 'wolf' }));
    const parsed = creatureSearchResponseSchema.safeParse(search);
    if (!parsed.success) {
      console.error('Creature search validation failed:', prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);
  });
});
