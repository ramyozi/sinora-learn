/**
 * Types pour le module écriture.
 *
 * Une `CharacterCard` représente un caractère individuel que l'utilisateur
 * apprend à écrire. C'est l'unité de progression SRS du module.
 */

export type CharacterGroup = 'people' | 'common' | 'numbers' | 'nature' | 'verbs' | 'places' | 'food';

export interface CharacterCard {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  /** Nombre de traits, utilisé pour le tri par difficulté visuelle. */
  strokes: number;
  group: CharacterGroup;
  /** V2 : radicaux / composants du caractere pour aide pedagogique. */
  components?: string[];
}
