import type { Character } from './types';

/**
 * Wang Shifu. Chauffeur de taxi a Pekin.
 * Direct, parfois rugueux, mais aide volontiers le voyageur perdu.
 */
export const WANG: Character = {
  id: 'wang',
  name: {
    hanzi: '王师傅',
    pinyin: 'Wáng Shīfu',
    translation: 'Maitre Wang',
  },
  role: 'driver',
  background:
    "Vingt ans de taxi a Pekin. Connait chaque hutong. Parle vite, accent du nord prononce.",
  personality: ['direct', 'gruff', 'helpful', 'opinionated'],
  speakingStyle: 'regional',
  region: 'Beijing',
  tone: 'gold',
  portraits: {
    neutral: { kind: 'initial', symbol: '王' },
    frustrated: { kind: 'initial', symbol: '王' },
    proud: { kind: 'initial', symbol: '王' },
  },
  appearsIn: ['taxi-ride'],
};
