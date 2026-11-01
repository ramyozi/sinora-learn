import type { Character } from './types';

/**
 * Anna. Etudiante francaise en echange a Shanghai.
 * Miroir du voyageur. Pose les questions que le voyageur n'ose pas poser.
 */
export const ANNA: Character = {
  id: 'anna',
  name: {
    hanzi: '安娜',
    pinyin: 'Ānnà',
    translation: 'Anna',
  },
  role: 'student',
  background:
    "Etudie le chinois depuis deux ans, en immersion a Fudan. Galere encore avec les tons.",
  personality: ['curious', 'self-deprecating', 'warm', 'observant'],
  speakingStyle: 'casual',
  region: 'Shanghai',
  tone: 'primary',
  portraits: {
    neutral: { kind: 'initial', symbol: 'A' },
    happy: { kind: 'initial', symbol: 'A' },
    frustrated: { kind: 'initial', symbol: 'A' },
  },
  appearsIn: [],
};
