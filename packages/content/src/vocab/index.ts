import type { Word, WordCategory, HskLevel } from '../types';

import { GREETINGS_WORDS } from './greetings';
import { RESTAURANT_WORDS } from './restaurant';
import { TRANSPORT_WORDS } from './transport';
import { AIRPORT_WORDS } from './airport';
import { METRO_WORDS } from './metro';
import { TAXI_WORDS } from './taxi';
import { HOTEL_WORDS } from './hotel';
import { PAYMENT_WORDS } from './payment';
import { WECHAT_ALIPAY_WORDS } from './wechat-alipay';
import { DIRECTIONS_WORDS } from './directions';
import { EMERGENCY_WORDS } from './emergency';
import { MEDICAL_WORDS } from './medical';
import { NUMBERS_WORDS } from './numbers';
import { HSK1_WORDS } from './hsk1';
import { HSK2_WORDS } from './hsk2';
import { HSK3_WORDS } from './hsk3';
import { GRAMMAR_WORDS } from './grammar';
import { EXPRESSIONS_WORDS } from './expressions';

/**
 * Tous les mots Sinora, agrégés depuis les modules thématiques.
 *
 * L'ordre suit la difficulté pédagogique : salutations en premier,
 * puis nourriture, mobilité, hébergement, paiement, orientation, urgence,
 * et enfin les chiffres (drillés à part).
 */
export const SEED_WORDS: Word[] = [
  ...GREETINGS_WORDS,
  ...RESTAURANT_WORDS,
  ...TRANSPORT_WORDS,
  ...AIRPORT_WORDS,
  ...METRO_WORDS,
  ...TAXI_WORDS,
  ...HOTEL_WORDS,
  ...PAYMENT_WORDS,
  ...WECHAT_ALIPAY_WORDS,
  ...DIRECTIONS_WORDS,
  ...EMERGENCY_WORDS,
  ...MEDICAL_WORDS,
  ...NUMBERS_WORDS,
  ...HSK1_WORDS,
  ...HSK2_WORDS,
  ...HSK3_WORDS,
  ...GRAMMAR_WORDS,
  ...EXPRESSIONS_WORDS,
];

export const WORDS_BY_ID: Record<string, Word> = Object.fromEntries(
  SEED_WORDS.map((w) => [w.id, w]),
);

export function wordsByCategory(category: WordCategory): Word[] {
  return SEED_WORDS.filter((w) => w.category === category);
}

export function wordsByIds(ids: string[]): Word[] {
  return ids.map((id) => WORDS_BY_ID[id]).filter((w): w is Word => Boolean(w));
}

/**
 * V2 : filtration par niveau HSK pour la vue de progression et les paths.
 * `null` retourne les mots voyage hors-HSK.
 */
export function wordsByHsk(level: HskLevel): Word[] {
  return SEED_WORDS.filter((w) => (w.hsk ?? null) === level);
}

// Ré-exports des packs individuels (utiles pour les leçons ciblées)
export {
  GREETINGS_WORDS,
  RESTAURANT_WORDS,
  TRANSPORT_WORDS,
  AIRPORT_WORDS,
  METRO_WORDS,
  TAXI_WORDS,
  HOTEL_WORDS,
  PAYMENT_WORDS,
  WECHAT_ALIPAY_WORDS,
  DIRECTIONS_WORDS,
  EMERGENCY_WORDS,
  MEDICAL_WORDS,
  NUMBERS_WORDS,
  HSK1_WORDS,
  HSK2_WORDS,
  HSK3_WORDS,
  GRAMMAR_WORDS,
  EXPRESSIONS_WORDS,
};
