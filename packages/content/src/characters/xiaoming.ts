import type { Character } from './types';

/**
 * Xiaoming. Enfant rencontre dans un parc.
 * Vocabulaire simple, phrases courtes, francheur enfantine.
 */
export const XIAOMING: Character = {
  id: 'xiaoming',
  name: {
    hanzi: '小明',
    pinyin: 'Xiǎo Míng',
    translation: 'Xiaoming',
  },
  role: 'child',
  background:
    "Sept ans. Court dans le parc avec son cerf-volant. Pose mille questions par minute.",
  personality: ['curious', 'spontaneous', 'innocent', 'playful'],
  speakingStyle: 'simple',
  tone: 'success',
  portraits: {
    neutral: { kind: 'initial', symbol: '小' },
    happy: { kind: 'initial', symbol: '小' },
    surprised: { kind: 'initial', symbol: '小' },
  },
  appearsIn: [],
};
