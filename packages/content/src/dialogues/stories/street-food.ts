import type { Story } from '../story-types';

export const streetFoodStory: Story = {
  id: 'street-food',
  start: 'arrive',
  characters: ['chen'],
  vocabIds: [
    'r-iwant',
    'r-thisone',
    'r-spicy',
    'r-notspicy',
    'p-howmuch',
    'wp-scan',
    'ex-take-away',
  ],
  nodes: {
    arrive: {
      id: 'arrive',
      speaker: 'narrator',
      background: 'night-market',
      note: "Marche de nuit. Lumieres rouges, fumee, brochettes qui grillent. Tu t\'approches d\'un stand qui sent bon. Le vendeur, M. Chen, te lance un sourire malicieux.",
      next: 'chen-greet',
    },
    'chen-greet': {
      id: 'chen-greet',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      line: { hanzi: '尝尝吗？', pinyin: 'cháng chang ma?', translation: 'Tu veux gouter ?' },
      choices: [
        {
          label: 'Demander ce que c\'est',
          utterance: { hanzi: '这是什么？', pinyin: 'zhè shì shénme?', translation: 'Qu\'est-ce que c\'est ?' },
          next: 'chen-explain',
          xp: 8,
        },
        {
          label: 'Demander si c\'est piquant',
          utterance: { hanzi: '辣吗？', pinyin: 'là ma?', translation: 'C\'est piquant ?' },
          next: 'chen-spice',
          xp: 10,
        },
      ],
    },
    'chen-explain': {
      id: 'chen-explain',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      line: { hanzi: '羊肉串。', pinyin: 'yángròu chuàn.', translation: 'Brochettes de mouton.' },
      next: 'chen-spice',
    },
    'chen-spice': {
      id: 'chen-spice',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      line: { hanzi: '可以微辣。', pinyin: 'kěyǐ wēi là.', translation: 'Je peux faire legerement epice.' },
      choices: [
        {
          label: 'OK pour legerement epice',
          utterance: { hanzi: '好的，微辣。', pinyin: 'hǎo de, wēi là.', translation: 'OK, legerement.' },
          next: 'chen-quantity',
          xp: 10,
        },
        {
          label: 'Sans epice',
          utterance: { hanzi: '不要辣。', pinyin: 'bú yào là.', translation: 'Pas epice.' },
          next: 'chen-quantity',
          xp: 8,
        },
      ],
    },
    'chen-quantity': {
      id: 'chen-quantity',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      line: { hanzi: '几串？', pinyin: 'jǐ chuàn?', translation: 'Combien de brochettes ?' },
      choices: [
        {
          label: 'Trois',
          utterance: { hanzi: '三串。', pinyin: 'sān chuàn.', translation: 'Trois.' },
          next: 'chen-price',
          xp: 6,
        },
        {
          label: 'Cinq',
          utterance: { hanzi: '五串。', pinyin: 'wǔ chuàn.', translation: 'Cinq.' },
          next: 'chen-price',
          xp: 8,
        },
      ],
    },
    'chen-price': {
      id: 'chen-price',
      speaker: 'npc',
      speakerName: 'M. Chen',
      characterId: 'chen',
      line: { hanzi: '一共十五块。', pinyin: 'yígòng shí wǔ kuài.', translation: 'Quinze yuans au total.' },
      end: {
        title: 'Premiere brochette du voyage',
        summary: "Tu paies en scannant le QR. Le mouton est grille a la perfection. Tu manges debout, devant le stand. C\'est ca, le vrai voyage.",
        xp: 35,
      },
    },
  },
};
