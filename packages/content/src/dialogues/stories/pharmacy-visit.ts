import type { Story } from '../story-types';

export const pharmacyVisitStory: Story = {
  id: 'pharmacy-visit',
  start: 'enter',
  characters: ['anna'],
  vocabIds: [
    'md-pharmacy',
    'md-medicine',
    'md-headache',
    'md-stomachache',
    'md-cold',
    'p-howmuch',
  ],
  nodes: {
    enter: {
      id: 'enter',
      speaker: 'narrator',
      background: 'pharmacy',
      note: "Petite pharmacie de quartier. Etageres murales pleines de boites. Une employee leve les yeux. Anna est venue avec toi : tu as mal au ventre depuis hier.",
      next: 'staff-greet',
    },
    'staff-greet': {
      id: 'staff-greet',
      speaker: 'npc',
      speakerName: 'Pharmacienne',
      line: { hanzi: '你好，哪里不舒服？', pinyin: 'nǐ hǎo, nǎli bù shūfu?', translation: "Bonjour, ou avez-vous mal ?" },
      choices: [
        {
          label: 'Dire que tu as mal au ventre',
          utterance: { hanzi: '我肚子疼。', pinyin: 'wǒ dùzi téng.', translation: "J'ai mal au ventre." },
          next: 'staff-asks-since',
          xp: 10,
        },
        {
          label: 'Dire que tu as mal a la tete',
          utterance: { hanzi: '我头疼。', pinyin: 'wǒ tóu téng.', translation: "J'ai mal a la tete." },
          next: 'staff-asks-since',
          xp: 10,
        },
      ],
    },
    'staff-asks-since': {
      id: 'staff-asks-since',
      speaker: 'npc',
      speakerName: 'Pharmacienne',
      line: { hanzi: '从什么时候开始？', pinyin: 'cóng shénme shíhou kāishǐ?', translation: 'Depuis quand ?' },
      choices: [
        {
          label: 'Depuis hier',
          utterance: { hanzi: '从昨天开始。', pinyin: 'cóng zuótiān kāishǐ.', translation: 'Depuis hier.' },
          next: 'staff-gives-meds',
          xp: 10,
        },
        {
          label: "Aujourd'hui",
          utterance: { hanzi: '今天。', pinyin: 'jīntiān.', translation: "Aujourd'hui." },
          next: 'staff-gives-meds',
          xp: 5,
        },
      ],
    },
    'staff-gives-meds': {
      id: 'staff-gives-meds',
      speaker: 'npc',
      speakerName: 'Pharmacienne',
      line: { hanzi: '吃这个药，一天三次。', pinyin: 'chī zhège yào, yì tiān sān cì.', translation: 'Prenez ce medicament, trois fois par jour.' },
      next: 'staff-price',
    },
    'staff-price': {
      id: 'staff-price',
      speaker: 'npc',
      speakerName: 'Pharmacienne',
      line: { hanzi: '一共三十五块。', pinyin: 'yígòng sān shí wǔ kuài.', translation: 'Trente-cinq yuans au total.' },
      choices: [
        {
          label: 'Payer en scannant',
          utterance: { hanzi: '我用支付宝。', pinyin: 'wǒ yòng zhīfùbǎo.', translation: "J'utilise Alipay." },
          next: 'end-ok',
          xp: 10,
        },
        {
          label: 'Demander une facture',
          utterance: { hanzi: '可以开发票吗？', pinyin: 'kěyǐ kāi fāpiào ma?', translation: 'Vous pouvez faire une facture ?' },
          next: 'end-receipt',
          xp: 12,
        },
      ],
    },
    'end-ok': {
      id: 'end-ok',
      speaker: 'narrator',
      end: {
        title: 'Tu as ton medicament',
        summary: "Anna te tape l'epaule. 'Bien gere.' Tu mangeras leger ce soir.",
        xp: 30,
      },
    },
    'end-receipt': {
      id: 'end-receipt',
      speaker: 'narrator',
      end: {
        title: 'Facture obtenue',
        summary: 'Petite victoire administrative. La pharmacienne sourit en tapant sur sa machine.',
        xp: 35,
      },
    },
  },
};
