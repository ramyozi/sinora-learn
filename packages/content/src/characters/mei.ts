import type { Character } from './types';

/**
 * Mei. Mentor principal de l'app.
 * Existe deja en V1 sous forme de mascotte panda. V2 lui donne un profil.
 */
export const MEI: Character = {
  id: 'mei',
  name: {
    hanzi: '小美',
    pinyin: 'Xiǎo Měi',
    translation: 'Mei',
  },
  role: 'mentor',
  background:
    "Compagnon d'apprentissage. Encourage sans juger, explique sans noyer. Suit le voyageur du premier mot au premier dialogue.",
  personality: ['warm', 'patient', 'curious', 'playful'],
  speakingStyle: 'casual',
  tone: 'primary',
  portraits: {
    neutral: { kind: 'initial', symbol: '美' },
    happy: { kind: 'initial', symbol: '美' },
    proud: { kind: 'initial', symbol: '美' },
  },
  appearsIn: [],
};
