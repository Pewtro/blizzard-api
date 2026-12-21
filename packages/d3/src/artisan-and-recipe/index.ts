import type { Resource } from '@blizzard-api/core';
import { d3BasePath } from '@blizzard-api/core';
import type { ArtisanResponse, Artisans, RecipeResponse } from './types';

/**
 * Returns the artisan information for the specified artisan slug.
 * @param artisanSlug The slug of the artisan.
 * @returns The artisan resource. See {@link ArtisanResponse}.
 */
export function artisan(artisanSlug: Artisans): Resource<ArtisanResponse> {
  return {
    path: `${d3BasePath}/artisan/${encodeURIComponent(artisanSlug.toLowerCase())}`,
  };
}

/**
 * Returns the recipe information for the specified artisan and recipe slugs.
 * @param artisanSlug The slug of the artisan.
 * @param recipeSlug The slug of the recipe.
 * @returns The recipe resource. See {@link RecipeResponse}.
 */
export function recipe(artisanSlug: Artisans, recipeSlug: string): Resource<RecipeResponse> {
  return {
    path: `${d3BasePath}/artisan/${encodeURIComponent(artisanSlug.toLowerCase())}/recipe/${encodeURIComponent(recipeSlug.toLowerCase())}`,
  };
}
