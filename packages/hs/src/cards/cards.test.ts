import type { Locales } from '@blizzard-api/core';
import { describe, expect, test } from 'vitest';
import type { CardSearchParameters } from './types';
import { cardSearch, fetchOneCard } from './index';

describe('cardSearch', () => {
  test('should return correct parameters for single values', () => {
    const options: CardSearchParameters = {
      attack: 5,
      collectible: 'collectible',
      defaultMercenary: 1,
      health: 10,
      manaCost: 2,
      mercenaryId: 123,
      tier: 1,
    };
    const result = cardSearch(options);
    expect(result.parameters).toEqual({
      ...options,
      attack: '5',
      collectible: '1',
      defaultMercenary: '1',
      health: '10',
      manaCost: '2',
      mercenaryId: '123',
      tier: '1',
    });
    expect(result.path).toBe('hearthstone/cards');
  });

  test('should return correct parameters for array values', () => {
    const options: CardSearchParameters = {
      attack: [1, 2, 3],
      collectible: 'both',
      defaultMercenary: [1, 2],
      health: [5, 10],
      manaCost: [2, 10],
      mercenaryId: [123, 456],
      tier: [2, 'hero'],
    };
    const result = cardSearch(options);
    expect(result.parameters).toEqual({
      ...options,
      attack: '1,2,3',
      collectible: '0,1',
      defaultMercenary: '1,2',
      health: '5,10',
      manaCost: '2,10',
      mercenaryId: '123,456',
      tier: '2,hero',
    });
    expect(result.path).toBe('hearthstone/cards');
  });

  test('should preserve zero-valued filters', () => {
    const result = cardSearch({
      attack: 0,
      defaultMercenary: 0,
      health: 0,
      manaCost: 0,
      mercenaryId: 0,
    });

    expect(result.parameters).toMatchObject({
      attack: '0',
      defaultMercenary: '0',
      health: '0',
      manaCost: '0',
      mercenaryId: '0',
    });
  });

  test('should handle undefined values correctly', () => {
    const options: CardSearchParameters = {};
    const result = cardSearch(options);
    expect(result.parameters).toEqual({
      ...options,
      attack: undefined,
      collectible: '0,1',
      defaultMercenary: undefined,
      health: undefined,
      manaCost: undefined,
      mercenaryId: undefined,
      tier: undefined,
    });
    expect(result.path).toBe('hearthstone/cards');
  });
});

describe('fetchOneCard', () => {
  test('should return correct parameters with default gameMode', () => {
    const id = 'card123';
    const options = { locale: 'en_US' as Locales };
    const result = fetchOneCard(id, options);
    expect(result.parameters).toEqual({
      gameMode: 'constructed',
      locale: 'en_US',
    });
    expect(result.path).toBe(`hearthstone/cards/${id}`);
  });

  test('should return correct parameters with specified gameMode', () => {
    const id = 'card123';
    const result = fetchOneCard(id, { gameMode: 'battlegrounds', locale: 'en_US' });
    expect(result.parameters).toEqual({
      gameMode: 'battlegrounds',
      locale: 'en_US',
    });
    expect(result.path).toBe(`hearthstone/cards/${id}`);
  });

  test('should handle undefined locale correctly', () => {
    const id = 'card123';
    const result = fetchOneCard(id, { gameMode: 'battlegrounds' });
    expect(result.parameters).toEqual({
      gameMode: 'battlegrounds',
      locale: undefined,
    });
    expect(result.path).toBe(`hearthstone/cards/${id}`);
  });
});
