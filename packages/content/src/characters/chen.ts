import type { Character } from './types';

/**
 * M. Chen. Commercant dans un marche de Guangzhou.
 * Negocie dur mais avec respect. Reconnait un voyageur informe et baisse les prix.
 */
export const CHEN: Character = {
  id: 'chen',
  name: {
    hanzi: '陈先生',
    pinyin: 'Chén xiānsheng',
    translation: 'Monsieur Chen',
  },
  role: 'shopkeeper',
  background:
    "Vend epices et the dans le marche de Qingping. Famille du metier depuis trois generations.",
  personality: ['sharp', 'theatrical', 'fair', 'proud'],
  speakingStyle: 'regional',
  region: 'Guangzhou',
  tone: 'gold',
  portraits: {
    neutral: { kind: 'initial', symbol: '陈' },
    happy: { kind: 'initial', symbol: '陈' },
    surprised: { kind: 'initial', symbol: '陈' },
  },
  appearsIn: [],
};
