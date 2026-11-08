import type { Character } from './types';

/**
 * Mme Liu. Tenanciere d'une maison de the a Shanghai.
 * Tres polie, formelle, patiente avec les debutants.
 */
export const LIU: Character = {
  id: 'liu',
  name: {
    hanzi: '刘女士',
    pinyin: 'Liú nǚshì',
    translation: 'Madame Liu',
  },
  role: 'host',
  background:
    "Tient une maison de the dans l'ancien quartier de Shanghai. Connait chaque the et chaque rituel.",
  personality: ['formal', 'gracious', 'observant', 'patient'],
  speakingStyle: 'formal',
  region: 'Shanghai',
  tone: 'jade',
  portraits: {
    neutral: { kind: 'initial', symbol: '刘' },
    happy: { kind: 'initial', symbol: '刘' },
    surprised: { kind: 'initial', symbol: '刘' },
  },
  appearsIn: ['restaurant-order'],
};
