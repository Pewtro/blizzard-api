/**
 * The base request path for the D3 API in the Blizzard API.
 */
export const d3BasePath = 'd3/data';

/**
 * The base request path for profile APIs in the D3 API.
 */
export const d3ProfileBasePath = `d3/profile`;

/**
 * The base request path for game data APIs in the D3 API.
 */
// eslint-disable-next-line unicorn/consistent-compound-words
export const d3GameDataBasePath = `data/d3`;

/**
 * The base request path for the Blizzard API for world of warcraft.
 */
export const wowBasePath = '/data/wow';

/**
 * The base request path for character APIs in World of Warcraft.
 */
export const wowCharacterBasePath = '/profile/wow/character';

/**
 * The base request path for account profile APIs in World of Warcraft.
 */
export const wowAccountProfileBasePath = '/profile/user/wow';

/**
 * The base request path for guild APIs in World of Warcraft.
 */
export const wowGuildBasePath = `${wowBasePath}/guild` as const;

/**
 * The base request path for media in the Blizzard API for world of warcraft.
 */
export const wowMediaBasePath = `${wowBasePath}/media` as const;

/**
 * The base request path for search in the Blizzard API for world of warcraft.
 */
export const wowSearchBasePath = `${wowBasePath}/search` as const;

/**
 * Base search parameters
 * orderby The field to order results by.
 * _page The page number to return.
 * @example
 * const params: BaseSearchParameters = {
 *  orderby: 'name',
 *  _page: 1,
 * };
 */
export interface BaseSearchParameters {
  _page?: number;
  orderby?: Array<string> | string;
}
/**
 * The standard structure to represent a World of Warcraft Character.
 */
export interface Character extends NameIdKey {
  realm: Realm;
  slug?: string;
}

/**
 * A record containing the RGBA values of a color.
 */
export interface Color {
  a: number;
  b: number;
  g: number;
  r: number;
}

/**
 * The faction associated with a character or entity in World of Warcraft.
 */
export interface Faction {
  name: string;
  type: Factions;
}

/**
 * The non-neutral faction associated with a character or entity in World of Warcraft.
 */
export interface NonNeutralFaction {
  name: string;
  type: NonNeutralFactions;
}

/**
 * The playable factions in World of Warcraft.
 */
export type Factions = 'ALLIANCE' | 'HORDE' | 'NEUTRAL';

/**
 * The playable factions at max level in World of Warcraft.
 */
export type NonNeutralFactions = 'ALLIANCE' | 'HORDE';

/**
 * The gender associated with a character or entity in World of Warcraft.
 */
export interface Gender {
  name: string;
  type: 'FEMALE' | 'MALE';
}

/**
 * The playable gender names/descriptions in World of Warcraft.
 */
export interface GenderName {
  female: null | string;
  male: null | string;
}

export interface Href {
  href: string;
}

/**
 * Base record interface containing key.href property that often appear in Blizzard API responses.
 */
export interface KeyBase {
  key: Href;
}

/**
 * Base record interface containing key.href and id properties that often appear together in Blizzard API responses.
 */
export interface IdKey extends KeyBase {
  id: number;
}

/**
 * The media asset associated with a character or entity in World of Warcraft.
 */
export interface MediaAsset {
  file_data_id?: number;
  key: string;
  value: string;
}

/**
 * Base record interface containing name and id properties that often appear together in Blizzard API responses.
 */
export interface NameId {
  id: number;
  name: string;
}

export interface NullishNameId {
  id: number;
  name: null | string;
}

/**
 * Base record interface containing name and type properties that often appear together in Blizzard API responses.
 */
export interface NameType {
  name: string;
  type: string;
}

export interface NullishNameType extends Omit<NameType, 'name'> {
  name: null | string;
}

/**
 * Base record containing both {@link KeyBase} and {@link NameId} interfaces.
 */
export interface NameIdKey extends IdKey, NameId {}

export interface NullishNameIdKey extends Omit<NameIdKey, 'name'> {
  name: null | string;
}

/**
 * The standard structure to represent a World of Warcraft Realm.
 */
export interface Realm extends KeyBase {
  id: number;
  name?: null | string;
  slug: string;
}

/**
 * Base interface for Blizzard API responses.
 */
export interface ResponseBase {
  _links: {
    self: Href;
  };
}
