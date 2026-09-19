import type { Word } from '../types';

/**
 * Transport général — verbes et mots transversaux à tous les modes.
 *
 * Les packs spécialisés (airport, metro, taxi, train) couvrent
 * le vocabulaire métier de chaque mode.
 */
export const TRANSPORT_WORDS: Word[] = [
  {
    id: 't-taxi',
    hanzi: '出租车',
    pinyin: 'chūzūchē',
    translation: 'taxi',
    category: 'transport',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [1, 1, 1],
  },
  {
    id: 't-metro',
    hanzi: '地铁',
    pinyin: 'dìtiě',
    translation: 'métro',
    category: 'transport',
    difficulty: 'easy',
    tonePattern: [4, 3],
  },
  {
    id: 't-train',
    hanzi: '火车',
    pinyin: 'huǒchē',
    translation: 'train',
    category: 'transport',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [3, 1],
    literal: 'feu-véhicule',
  },
  {
    id: 't-station',
    hanzi: '车站',
    pinyin: 'chēzhàn',
    translation: 'gare, station',
    category: 'transport',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [1, 4],
  },
  {
    id: 't-airport',
    hanzi: '机场',
    pinyin: 'jīchǎng',
    translation: 'aéroport',
    category: 'transport',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [1, 3],
  },
  {
    id: 't-ticket',
    hanzi: '票',
    pinyin: 'piào',
    translation: 'billet',
    category: 'transport',
    difficulty: 'starter',
    hsk: 1,
    tonePattern: [4],
  },
  {
    id: 't-goto',
    hanzi: '去',
    pinyin: 'qù',
    translation: 'aller à',
    category: 'transport',
    difficulty: 'starter',
    hsk: 1,
    tonePattern: [4],
    example: {
      hanzi: '我去北京。',
      pinyin: 'wǒ qù Běijīng.',
      translation: 'je vais à Pékin.',
    },
  },
  {
    id: 't-here',
    hanzi: '这里',
    pinyin: 'zhèlǐ',
    translation: 'ici',
    category: 'transport',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [4, 3],
  },
  {
    id: 't-stop',
    hanzi: '停',
    pinyin: 'tíng',
    translation: "s'arrêter",
    category: 'transport',
    difficulty: 'easy',
    tonePattern: [2],
  },
];
