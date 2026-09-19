import type { Word } from '../types';

/**
 * Urgence — santé, sécurité, demande d'aide.
 *
 * Le pack `medical.ts` (V2) couvre symptômes et pharmacie.
 */
export const EMERGENCY_WORDS: Word[] = [
  {
    id: 'e-help',
    hanzi: '帮助',
    pinyin: 'bāngzhù',
    translation: 'aide',
    category: 'emergency',
    difficulty: 'easy',
    hsk: 2,
    tonePattern: [1, 4],
  },
  {
    id: 'e-hospital',
    hanzi: '医院',
    pinyin: 'yīyuàn',
    translation: 'hôpital',
    category: 'emergency',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [1, 4],
  },
  {
    id: 'e-doctor',
    hanzi: '医生',
    pinyin: 'yīshēng',
    translation: 'médecin',
    category: 'emergency',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [1, 1],
  },
  {
    id: 'e-police',
    hanzi: '警察',
    pinyin: 'jǐngchá',
    translation: 'police',
    category: 'emergency',
    difficulty: 'easy',
    tonePattern: [3, 2],
  },
];
