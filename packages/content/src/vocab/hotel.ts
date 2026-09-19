import type { Word } from '../types';

/**
 * Hôtel — check-in, chambre, services basiques.
 */
export const HOTEL_WORDS: Word[] = [
  {
    id: 'h-hotel',
    hanzi: '酒店',
    pinyin: 'jiǔdiàn',
    translation: 'hôtel',
    category: 'hotel',
    difficulty: 'easy',
    tonePattern: [3, 4],
  },
  {
    id: 'h-room',
    hanzi: '房间',
    pinyin: 'fángjiān',
    translation: 'chambre',
    category: 'hotel',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [2, 1],
  },
  {
    id: 'h-key',
    hanzi: '钥匙',
    pinyin: 'yàoshi',
    translation: 'clé',
    category: 'hotel',
    difficulty: 'medium',
    tonePattern: [4, 5],
  },
  {
    id: 'h-wifi',
    hanzi: '密码',
    pinyin: 'mìmǎ',
    translation: 'mot de passe (Wi-Fi)',
    category: 'hotel',
    difficulty: 'medium',
    tonePattern: [4, 3],
  },
];
