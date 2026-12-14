import { playableClass, playableClassIndex, playableClassMedia } from '@blizzard-api/classic-wow/playable-class';
import { describe, expect, test } from 'vitest';
import { prettifyError } from 'zod';
import {
  playableClassIndexResponseSchema,
  playableClassMediaResponseSchema,
  playableClassResponseSchema,
} from '../../../generated/schemas/classic-wow';
import { getIntegrationTestClient } from '../utils/client';
import { getRandomSample } from '../utils/random';

describe('classic-wow playable class integration', async () => {
  const client = await getIntegrationTestClient();

  test.each(['static-classic1x', 'static-classic', 'static-classicann'] as const)(
    'fetches playable class and media by id for %s',
    async (namespace) => {
      const indices = await client.sendRequest(playableClassIndex(namespace));
      const parsedIndices = playableClassIndexResponseSchema.safeParse(indices);
      if (!parsedIndices.success) {
        console.error('Playable class index validation failed:', prettifyError(parsedIndices.error));
      }
      expect(parsedIndices.success).toBe(true);

      const classIndices = getRandomSample(indices?.classes, 5);
      const classRequests = classIndices.map(async (playerClass) => ({
        id: playerClass.id,
        response: await client.sendRequest(playableClass(namespace, playerClass.id)),
      }));
      const mediaRequests = classIndices.map(async (playerClass) => ({
        id: playerClass.id,
        response: await client.sendRequest(playableClassMedia(namespace, playerClass.id)),
      }));
      const responses = await Promise.all(classRequests);
      for (const { id, response } of responses) {
        const parsed = playableClassResponseSchema.safeParse(response);
        if (!parsed.success) {
          console.error('Playable class validation failed for', namespace, id, prettifyError(parsed.error));
        }
        expect(parsed.success).toBe(true);
      }
      const mediaResponses = await Promise.all(mediaRequests);
      for (const { id, response } of mediaResponses) {
        const mediaParsed = playableClassMediaResponseSchema.safeParse(response);

        if (!mediaParsed.success) {
          console.error('Playable class media validation failed for', namespace, id, prettifyError(mediaParsed.error));
        }
        expect(mediaParsed.success).toBe(true);
      }
    },
  );
});
