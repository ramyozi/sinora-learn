/**
 * Types de contenu Sinora Learn.
 *
 * Le contenu est typé strictement pour qu'on puisse l'enrichir
 * sans casser les écrans qui le consomment.
 */

export type Difficulty = 'starter' | 'easy' | 'medium' | 'hard';

export type WordCategory =
  | 'greetings'
  | 'transport'
  | 'restaurant'
  | 'hotel'
  | 'shopping'
  | 'payment'
  | 'directions'
  | 'emergency'
  | 'social'
  | 'numbers'
  | 'time'
  | 'culture';

export interface Word {
  id: string;
  hanzi: string;
  pinyin: string;
  translation: string;
  literal?: string;
  category: WordCategory;
  difficulty: Difficulty;
  example?: {
    hanzi: string;
    pinyin: string;
    translation: string;
  };
  tags?: string[];
  audio?: string;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: WordCategory;
  difficulty: Difficulty;
  description: string;
  emoji: string;
  tone: 'brand' | 'jade' | 'gold' | 'ink';
  wordIds: string[];
  xpReward: number;
}

export interface DialogueScene {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  emoji: string;
  tone: 'brand' | 'jade' | 'gold' | 'ink';
  difficulty: Difficulty;
  estimatedMinutes: number;
  /** Reference to an inkjs JSON story (loaded lazily). */
  storyId: string;
}

export interface CultureCard {
  id: string;
  title: string;
  emoji: string;
  body: string;
  category: 'etiquette' | 'food' | 'apps' | 'transport' | 'travel-tip';
}

export interface CharacterPortrait {
  id: string;
  name: string;
  hanzi: string;
  role: string;
  description: string;
  /** SVG accent color */
  color: 'brand' | 'jade' | 'gold' | 'ink';
}
