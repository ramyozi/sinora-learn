import type { Story } from '../story-types';

export const didiCallStory: Story = {
  id: 'didi-call',
  start: 'open-app',
  characters: ['yuan'],
  vocabIds: [
    'tx-didi',
    'tx-driver',
    'tx-address',
    'tx-stophere',
    'wp-scan',
    'g-thanks',
  ],
  nodes: {
    'open-app': {
      id: 'open-app',
      speaker: 'narrator',
      background: 'street-day',
      note: "Trottoir de Pekin. Tu sors ton telephone, Yuán regarde par-dessus ton epaule. DiDi est deja installe.",
      next: 'yuan-tip',
    },
    'yuan-tip': {
      id: 'yuan-tip',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: { hanzi: '先输入目的地。', pinyin: 'xiān shūrù mùdìdì.', translation: 'Entre la destination d\'abord.' },
      choices: [
        {
          label: 'Taper le nom de l\'hotel',
          utterance: { hanzi: '酒店名字。', pinyin: 'jiǔdiàn míngzi.', translation: 'Nom de l\'hotel.' },
          next: 'driver-arrives',
          xp: 8,
        },
        {
          label: 'Demander si l\'adresse marche',
          utterance: { hanzi: '这个地址行吗？', pinyin: 'zhège dìzhǐ xíng ma?', translation: 'Cette adresse marche ?' },
          next: 'yuan-confirm',
          xp: 12,
        },
      ],
    },
    'yuan-confirm': {
      id: 'yuan-confirm',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: { hanzi: '没问题，叫车吧。', pinyin: 'méi wèntí, jiào chē ba.', translation: 'Aucun probleme, appelle.' },
      next: 'driver-arrives',
    },
    'driver-arrives': {
      id: 'driver-arrives',
      speaker: 'narrator',
      note: "Trois minutes. Une voiture noire s'arrete. Plaque correcte. Tu montes.",
      next: 'driver-greet',
    },
    'driver-greet': {
      id: 'driver-greet',
      speaker: 'npc',
      speakerName: 'Chauffeur',
      line: { hanzi: '您好，是去酒店吗？', pinyin: 'nín hǎo, shì qù jiǔdiàn ma?', translation: 'Bonjour, on va a l\'hotel ?' },
      choices: [
        {
          label: 'Confirmer',
          utterance: { hanzi: '对，谢谢。', pinyin: 'duì, xièxie.', translation: 'Oui, merci.' },
          next: 'driver-route',
          xp: 6,
        },
      ],
    },
    'driver-route': {
      id: 'driver-route',
      speaker: 'npc',
      speakerName: 'Chauffeur',
      line: { hanzi: '大概二十分钟。', pinyin: 'dàgài èrshí fēnzhōng.', translation: 'Environ vingt minutes.' },
      next: 'arrive',
    },
    arrive: {
      id: 'arrive',
      speaker: 'npc',
      speakerName: 'Chauffeur',
      line: { hanzi: '到了。', pinyin: 'dào le.', translation: 'Arrivee.' },
      choices: [
        {
          label: 'Remercier et descendre',
          utterance: { hanzi: '谢谢，再见。', pinyin: 'xièxie, zàijiàn.', translation: 'Merci, au revoir.' },
          next: 'end-ok',
          xp: 8,
        },
      ],
    },
    'end-ok': {
      id: 'end-ok',
      speaker: 'narrator',
      end: {
        title: 'Course terminee',
        summary: 'Paiement automatique via l\'app. Tu descends, Yuán te tape l\'epaule.',
        xp: 25,
      },
    },
  },
};
