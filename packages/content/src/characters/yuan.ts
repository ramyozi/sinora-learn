import type { Character } from './types';

/**
 * Yuán. Ami voyageur experimente, base a Pekin.
 * Encourage le voyageur, debloque les premiers dialogues survival.
 */
export const YUAN: Character = {
  id: 'yuan',
  name: {
    hanzi: '袁',
    pinyin: 'Yuán',
    translation: 'Yuán',
  },
  role: 'friend',
  background:
    "Bouge entre Pekin et le sud pour son boulot. Connait les codes locaux. Prefere la rue au manuel.",
  personality: ['energetic', 'practical', 'sarcastic', 'reliable'],
  speakingStyle: 'casual',
  region: 'Beijing',
  tone: 'accent',
  portraits: {
    neutral: { kind: 'initial', symbol: '袁' },
    happy: { kind: 'initial', symbol: '袁' },
    frustrated: { kind: 'initial', symbol: '袁' },
  },
  appearsIn: [],
};
