import type { City } from '@sinora-learn/content';

import type { SceneCoverTone } from '@/components/visual';

/**
 * Palette par ville. Influence le ton visuel des covers et heros.
 *
 *  - Beijing : rouge cinnabar (lanternes, dynastie Ming)
 *  - Shanghai : jade (modernite, fleuve Huangpu)
 *  - Guangzhou : gold (commerce, marche Qingping)
 *  - Xi'an : ink (terre, histoire ancienne)
 *  - Chengdu : accent (panda, douceur)
 *  - Chongqing : primary (rouge piquant, hotpot)
 *
 * Pour les city inconnues, fallback `primary`.
 */
export const CITY_TONE: Record<City, SceneCoverTone> = {
  Beijing: 'cinnabar',
  Shanghai: 'jade',
  Guangzhou: 'gold',
  "Xi'an": 'ink',
  Chengdu: 'accent',
  Chongqing: 'primary',
};

export function cityTone(city?: City | string | null): SceneCoverTone {
  if (!city) return 'primary';
  return CITY_TONE[city as City] ?? 'primary';
}

/** Sous-titre evocateur par ville. Sert dans les heros. */
export const CITY_FLAVOR: Record<City, string> = {
  Beijing: 'Cour imperiale, hutongs, the et lanternes',
  Shanghai: 'Bund au coucher, neons et maisons de the',
  Guangzhou: 'Marche bouillonnant, dim sum et cantonais',
  "Xi'an": 'Muraille ancienne, soldats de terre cuite',
  Chengdu: 'Panda, hotpot doux et opera du Sichuan',
  Chongqing: 'Brouillard de montagne, hotpot enflamme',
};

export function cityFlavor(city?: City | string | null): string | undefined {
  if (!city) return undefined;
  return CITY_FLAVOR[city as City];
}
