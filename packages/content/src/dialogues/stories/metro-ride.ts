import type { Story } from '../story-types';

export const metroRideStory: Story = {
  id: 'metro-ride',
  start: 'entrance',
  characters: ['yuan'],
  vocabIds: [
    'm-line',
    'm-transfer',
    'm-card',
    'm-qrcode',
    'm-nextstop',
    'wp-scan',
  ],
  nodes: {
    entrance: {
      id: 'entrance',
      speaker: 'narrator',
      background: 'metro-entrance',
      note: "Station de metro a Shanghai. Yuán te montre les tourniquets. Il faut scanner un code QR pour entrer.",
      next: 'yuan-card',
    },
    'yuan-card': {
      id: 'yuan-card',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: {
        hanzi: '你有交通卡吗？',
        pinyin: 'nǐ yǒu jiāotōng kǎ ma?',
        translation: 'Tu as une carte de transport ?',
      },
      choices: [
        {
          label: 'Dire non, demander comment payer',
          utterance: { hanzi: '没有，怎么付钱？', pinyin: 'méi yǒu, zěnme fù qián?', translation: 'Non, comment payer ?' },
          next: 'yuan-explain-qr',
          xp: 10,
        },
        {
          label: 'Dire oui',
          utterance: { hanzi: '有。', pinyin: 'yǒu.', translation: 'Oui.' },
          next: 'yuan-scan',
          xp: 5,
        },
      ],
    },
    'yuan-explain-qr': {
      id: 'yuan-explain-qr',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: {
        hanzi: '用支付宝扫码就可以。',
        pinyin: 'yòng zhīfùbǎo sǎo mǎ jiù kěyǐ.',
        translation: 'Tu peux scanner avec Alipay.',
      },
      next: 'yuan-scan',
    },
    'yuan-scan': {
      id: 'yuan-scan',
      speaker: 'narrator',
      note: "Le tourniquet s'ouvre. Vous descendez sur le quai. L'annonce vocale chante la prochaine station.",
      next: 'announce',
    },
    announce: {
      id: 'announce',
      speaker: 'npc',
      speakerName: 'Annonce',
      line: {
        hanzi: '下一站，人民广场。',
        pinyin: 'xià yí zhàn, rénmín guǎngchǎng.',
        translation: 'Prochaine station, Place du Peuple.',
      },
      choices: [
        {
          label: 'Demander si on descend ici',
          utterance: { hanzi: '在这里下车吗？', pinyin: 'zài zhèlǐ xià chē ma?', translation: 'On descend ici ?' },
          next: 'yuan-next',
          xp: 8,
        },
        {
          label: 'Attendre la station suivante',
          next: 'yuan-next',
        },
      ],
    },
    'yuan-next': {
      id: 'yuan-next',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: {
        hanzi: '不是，再坐两站。',
        pinyin: 'bú shì, zài zuò liǎng zhàn.',
        translation: 'Non, encore deux stations.',
      },
      next: 'end-ok',
    },
    'end-ok': {
      id: 'end-ok',
      speaker: 'narrator',
      end: {
        title: 'Premier metro reussi',
        summary: 'Tu sors avec Yuán a la bonne station. Le bruit de la ville change deja.',
        xp: 30,
      },
    },
  },
};
