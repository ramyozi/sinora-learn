import type { Story } from '../story-types';

export const alipayPayStory: Story = {
  id: 'alipay-pay',
  start: 'shop',
  characters: ['liu'],
  vocabIds: [
    'wp-alipay',
    'wp-scan',
    'wp-paycode',
    'wp-confirm',
    'wp-success',
    'p-howmuch',
  ],
  nodes: {
    shop: {
      id: 'shop',
      speaker: 'narrator',
      background: 'teahouse-counter',
      note: "Comptoir de la maison de the de Mme Liu. Tu as choisi un sachet de oolong. C'est l'heure de payer.",
      next: 'liu-total',
    },
    'liu-total': {
      id: 'liu-total',
      speaker: 'npc',
      speakerName: 'Madame Liu',
      characterId: 'liu',
      line: {
        hanzi: '一共三十八块。',
        pinyin: 'yígòng sān shí bā kuài.',
        translation: 'Trente-huit yuans au total.',
      },
      choices: [
        {
          label: 'Demander a payer par Alipay',
          utterance: { hanzi: '可以用支付宝吗？', pinyin: 'kěyǐ yòng zhīfùbǎo ma?', translation: 'Je peux payer avec Alipay ?' },
          next: 'liu-yes',
          xp: 12,
        },
        {
          label: 'Sortir des especes',
          utterance: { hanzi: '现金可以吗？', pinyin: 'xiànjīn kěyǐ ma?', translation: 'Especes c\'est OK ?' },
          next: 'liu-cash',
          xp: 5,
        },
      ],
    },
    'liu-yes': {
      id: 'liu-yes',
      speaker: 'npc',
      speakerName: 'Madame Liu',
      characterId: 'liu',
      line: {
        hanzi: '当然，扫这个码。',
        pinyin: 'dāngrán, sǎo zhège mǎ.',
        translation: 'Bien sur, scanne ce code.',
      },
      next: 'scan-step',
    },
    'liu-cash': {
      id: 'liu-cash',
      speaker: 'npc',
      speakerName: 'Madame Liu',
      characterId: 'liu',
      line: {
        hanzi: '没问题，但我没有零钱。',
        pinyin: 'méi wèntí, dàn wǒ méi yǒu língqián.',
        translation: 'Aucun probleme, mais je n\'ai pas la monnaie.',
      },
      next: 'scan-step',
    },
    'scan-step': {
      id: 'scan-step',
      speaker: 'narrator',
      note: 'Tu ouvres Alipay. Tu pointes la camera sur le QR code. Trois chiffres apparaissent. Trente-huit. Tu confirmes.',
      next: 'liu-success',
    },
    'liu-success': {
      id: 'liu-success',
      speaker: 'npc',
      speakerName: 'Madame Liu',
      characterId: 'liu',
      line: {
        hanzi: '支付成功，谢谢！',
        pinyin: 'zhīfù chénggōng, xièxie!',
        translation: 'Paiement reussi, merci !',
      },
      end: {
        title: 'Tu paies comme un local',
        summary: 'Mme Liu te tend le sachet. Le geste a pris quinze secondes. Ton smartphone est ton portefeuille.',
        xp: 35,
      },
    },
  },
};
