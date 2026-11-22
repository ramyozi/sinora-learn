import type { Story } from '../story-types';

export const marketHaggleStory: Story = {
  id: 'market-haggle',
  start: 'browse',
  characters: ['chen'],
  vocabIds: [
    'p-howmuch',
    'p-expensive',
    'p-cheaper',
    'p-kuai',
    'g-thanks',
    'r-tea',
  ],
  nodes: {
    browse: {
      id: 'browse',
      speaker: 'narrator',
      background: 'market-day',
      note: "Marche de Qingping, Guangzhou. Odeurs d'epices, voix qui appellent. M. Chen tient le stand de the.",
      next: 'chen-pitch',
    },
    'chen-pitch': {
      id: 'chen-pitch',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      background: 'market-day',
      line: {
        hanzi: '看看吧，最好的茶！',
        pinyin: 'kàn kàn ba, zuì hǎo de chá!',
        translation: 'Regarde, le meilleur the !',
      },
      choices: [
        {
          label: 'Demander le prix',
          utterance: { hanzi: '多少钱？', pinyin: 'duōshao qián?', translation: 'Combien ?' },
          next: 'chen-price',
          xp: 5,
        },
        {
          label: 'Sentir le the',
          next: 'chen-smell',
        },
      ],
    },
    'chen-smell': {
      id: 'chen-smell',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      line: {
        hanzi: '香吧？',
        pinyin: 'xiāng ba?',
        translation: 'Ca sent bon, hein ?',
      },
      next: 'chen-price',
    },
    'chen-price': {
      id: 'chen-price',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      line: {
        hanzi: '一百块。',
        pinyin: 'yì bǎi kuài.',
        translation: 'Cent yuans.',
      },
      choices: [
        {
          label: 'Trouver trop cher',
          utterance: { hanzi: '太贵了。', pinyin: 'tài guì le.', translation: "C'est trop cher." },
          next: 'chen-negotiate',
          xp: 10,
        },
        {
          label: 'Demander moins cher',
          utterance: { hanzi: '便宜一点。', pinyin: 'piányi yìdiǎn.', translation: 'Un peu moins cher.' },
          next: 'chen-negotiate',
          xp: 12,
        },
        {
          label: 'Payer sans negocier',
          next: 'end-paid-full',
        },
      ],
    },
    'chen-negotiate': {
      id: 'chen-negotiate',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      line: {
        hanzi: '八十块，最低了。',
        pinyin: 'bā shí kuài, zuì dī le.',
        translation: 'Quatre-vingts. Mon dernier prix.',
      },
      choices: [
        {
          label: 'Accepter',
          utterance: { hanzi: '好的。', pinyin: 'hǎo de.', translation: "D'accord." },
          next: 'end-deal',
          xp: 12,
        },
        {
          label: 'Insister, soixante-dix',
          utterance: { hanzi: '七十吧。', pinyin: 'qī shí ba.', translation: 'Soixante-dix ?' },
          next: 'chen-final',
          xp: 8,
        },
      ],
    },
    'chen-final': {
      id: 'chen-final',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      line: {
        hanzi: '七十五，不能再低了。',
        pinyin: 'qī shí wǔ, bù néng zài dī le.',
        translation: "Soixante-quinze. Pas moins.",
      },
      next: 'end-deal-low',
    },
    'end-paid-full': {
      id: 'end-paid-full',
      speaker: 'narrator',
      end: {
        title: 'Affaire conclue, prix plein',
        summary: "Tu payes cent yuans sans broncher. M. Chen sourit largement. Tu n'as pas joue le jeu.",
        xp: 15,
      },
    },
    'end-deal': {
      id: 'end-deal',
      speaker: 'narrator',
      end: {
        title: 'Negociation classique',
        summary: "Tu repars avec le the a quatre-vingts. M. Chen hoche la tete. Tu as joue le jeu.",
        xp: 30,
      },
    },
    'end-deal-low': {
      id: 'end-deal-low',
      speaker: 'narrator',
      end: {
        title: 'Bon prix',
        summary: "Soixante-quinze yuans, signe d'un client qui sait. M. Chen grimace mais respecte.",
        xp: 40,
      },
    },
  },
};
