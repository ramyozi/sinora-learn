import type { Story } from '../story-types';

export const shoppingClothesStory: Story = {
  id: 'shopping-clothes',
  start: 'shop',
  characters: ['anna'],
  vocabIds: [
    'hsk1-clothes',
    'r-thisone',
    'p-howmuch',
    'p-cheaper',
    'ex-can-i-try',
    'g-thanks',
  ],
  nodes: {
    shop: {
      id: 'shop',
      speaker: 'narrator',
      background: 'shop',
      note: "Boutique de vetements dans un mall de Shanghai. Tu repere une veste qui pourrait te plaire. Anna est avec toi pour t\'eviter les pieges.",
      next: 'staff-greet',
    },
    'staff-greet': {
      id: 'staff-greet',
      speaker: 'npc',
      speakerName: 'Vendeuse',
      line: { hanzi: '欢迎，喜欢吗？', pinyin: 'huānyíng, xǐhuan ma?', translation: 'Bienvenue, ca vous plait ?' },
      choices: [
        {
          label: 'Demander a essayer',
          utterance: { hanzi: '我可以试一下吗？', pinyin: 'wǒ kěyǐ shì yíxià ma?', translation: 'Je peux essayer ?' },
          next: 'staff-try',
          xp: 12,
        },
        {
          label: 'Demander le prix',
          utterance: { hanzi: '多少钱？', pinyin: 'duōshao qián?', translation: 'Combien ?' },
          next: 'staff-price',
          xp: 8,
        },
      ],
    },
    'staff-try': {
      id: 'staff-try',
      speaker: 'npc',
      speakerName: 'Vendeuse',
      line: { hanzi: '当然，更衣室在那边。', pinyin: 'dāngrán, gēngyīshì zài nàbiān.', translation: 'Bien sur, la cabine est la-bas.' },
      next: 'after-try',
    },
    'after-try': {
      id: 'after-try',
      speaker: 'narrator',
      note: 'La veste te va. Couleur correcte. Tu reviens au comptoir.',
      next: 'staff-price',
    },
    'staff-price': {
      id: 'staff-price',
      speaker: 'npc',
      speakerName: 'Vendeuse',
      line: { hanzi: '三百九十八。', pinyin: 'sān bǎi jiǔ shí bā.', translation: 'Trois cent quatre-vingt-dix-huit.' },
      choices: [
        {
          label: 'Trouver trop cher',
          utterance: { hanzi: '有点儿贵。', pinyin: 'yǒu diǎnr guì.', translation: 'Un peu cher.' },
          next: 'staff-negotiate',
          xp: 12,
        },
        {
          label: 'Accepter',
          utterance: { hanzi: '好的，我买。', pinyin: 'hǎo de, wǒ mǎi.', translation: 'OK, je prends.' },
          next: 'end-paid-full',
          xp: 6,
        },
      ],
    },
    'staff-negotiate': {
      id: 'staff-negotiate',
      speaker: 'npc',
      speakerName: 'Vendeuse',
      line: { hanzi: '可以打九折。', pinyin: 'kěyǐ dǎ jiǔ zhé.', translation: 'Je peux faire dix pour cent.' },
      end: {
        title: 'Belle veste',
        summary: 'Tu paies via WeChat. Anna te chuchote : "Tu as bien gere." Tu sors avec ton sac.',
        xp: 30,
      },
    },
    'end-paid-full': {
      id: 'end-paid-full',
      speaker: 'narrator',
      end: {
        title: 'Achat sans negociation',
        summary: 'Anna te lance un regard. La prochaine fois, tu negocies. Mais la veste est tres bien.',
        xp: 20,
      },
    },
  },
};
