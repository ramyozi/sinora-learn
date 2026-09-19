import type { Word } from '../types';

/**
 * Demander son chemin — verbe de localisation et points cardinaux.
 */
export const DIRECTIONS_WORDS: Word[] = [
  {
    id: 'd-where',
    hanzi: '在哪里',
    pinyin: 'zài nǎli',
    translation: 'où est…',
    category: 'directions',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [4, 3, 5],
    example: {
      hanzi: '厕所在哪里？',
      pinyin: 'cèsuǒ zài nǎli?',
      translation: 'où sont les toilettes ?',
    },
  },
  {
    id: 'd-toilet',
    hanzi: '厕所',
    pinyin: 'cèsuǒ',
    translation: 'toilettes',
    category: 'directions',
    difficulty: 'easy',
    tonePattern: [4, 3],
  },
  {
    id: 'd-left',
    hanzi: '左',
    pinyin: 'zuǒ',
    translation: 'gauche',
    category: 'directions',
    difficulty: 'starter',
    hsk: 1,
    tonePattern: [3],
  },
  {
    id: 'd-right',
    hanzi: '右',
    pinyin: 'yòu',
    translation: 'droite',
    category: 'directions',
    difficulty: 'starter',
    hsk: 1,
    tonePattern: [4],
  },
  {
    id: 'd-straight',
    hanzi: '一直走',
    pinyin: 'yìzhí zǒu',
    translation: 'tout droit',
    category: 'directions',
    difficulty: 'easy',
    tonePattern: [4, 2, 3],
  },
];
