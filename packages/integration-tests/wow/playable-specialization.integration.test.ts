import {
  playableSpecialization,
  playableSpecializationIndex,
  playableSpecializationMedia,
} from '@blizzard-api/wow/playable-specialization';
import { describe, test } from 'vitest';
import { prettifyError } from 'zod';
import {
  playableSpecializationIndexResponseSchema,
  playableSpecializationMediaResponseSchema,
  playableSpecializationResponseSchema,
} from '../../../generated/schemas/wow/playable-specialization';
import { getIntegrationTestClient } from '../utils/client';
import { getRandomSample } from '../utils/random';

const ignored_specs = new Set([
  //Talebound
  //Witch
  1496,
  //Slayer
  1497,
  //Inquisitor
  1498,
]);

describe('wow playable-specialization integration', async () => {
  const client = await getIntegrationTestClient();
  test('validates playable specialization index and fetches detail', async ({ expect }) => {
    const index = await client.sendRequest(playableSpecializationIndex());
    const parsed = playableSpecializationIndexResponseSchema.safeParse(index);
    if (!parsed.success) {
      console.error('Playable specialization index validation failed:', prettifyError(parsed.error));
    }
    expect(parsed.success).toBe(true);

    const sampledSpecializations = getRandomSample(index?.character_specializations, 5).filter(
      (spec) => !ignored_specs.has(spec.id),
    );
    const requests = Array.from(sampledSpecializations, (specialization) =>
      client.sendRequest(playableSpecialization(specialization.id)),
    );

    const responses = await Promise.all(requests);
    for (const spec of responses) {
      const parsedSpec = playableSpecializationResponseSchema.safeParse(spec);
      if (!parsedSpec.success) {
        console.error('Playable specialization detail validation failed:', spec?.id, prettifyError(parsedSpec.error));
      }

      expect(parsedSpec.success).toBe(true);

      const media = await client.sendRequest(playableSpecializationMedia(spec!.id));
      const parsedMedia = playableSpecializationMediaResponseSchema.safeParse(media);
      if (!parsedMedia.success) {
        console.error('Playable specialization media validation failed:', spec!.id, prettifyError(parsedMedia.error));
      }
      expect(parsedMedia.success).toBe(true);
    }
  });
});
