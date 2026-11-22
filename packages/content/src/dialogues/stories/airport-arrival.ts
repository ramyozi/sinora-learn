import type { Story } from '../story-types';

export const airportArrivalStory: Story = {
  id: 'airport-arrival',
  start: 'land',
  characters: ['yuan'],
  vocabIds: [
    'g-hello',
    'ap-passport',
    'ap-baggage',
    't-airport',
    'tx-didi',
    'h-hotel',
  ],
  nodes: {
    land: {
      id: 'land',
      speaker: 'narrator',
      background: 'airport',
      note: "Aeroport de Pekin, hall des arrivees. Yuán t'attend pres du tapis 7, un sourire en coin.",
      next: 'yuan-greet',
    },
    'yuan-greet': {
      id: 'yuan-greet',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      background: 'airport',
      line: {
        hanzi: '欢迎来到北京！',
        pinyin: 'huānyíng lái dào Běijīng!',
        translation: 'Bienvenue a Pekin !',
      },
      choices: [
        {
          label: 'Repondre en chinois',
          utterance: { hanzi: '你好！', pinyin: 'nǐ hǎo!', translation: 'Bonjour !' },
          next: 'yuan-baggage',
          xp: 8,
        },
        {
          label: 'Sourire et faire un signe',
          next: 'yuan-baggage',
        },
      ],
    },
    'yuan-baggage': {
      id: 'yuan-baggage',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: {
        hanzi: '你的行李呢？',
        pinyin: 'nǐ de xíngli ne?',
        translation: 'Tes bagages ?',
      },
      choices: [
        {
          label: 'Pointer le tapis',
          utterance: { hanzi: '在那里。', pinyin: 'zài nàlǐ.', translation: 'Par la-bas.' },
          next: 'yuan-leave',
          xp: 6,
        },
        {
          label: 'Dire que tu attends encore',
          utterance: { hanzi: '还没有。', pinyin: 'hái méi yǒu.', translation: 'Pas encore.' },
          next: 'yuan-wait',
        },
      ],
    },
    'yuan-wait': {
      id: 'yuan-wait',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: {
        hanzi: '没关系，我等你。',
        pinyin: 'méi guānxi, wǒ děng nǐ.',
        translation: 'Pas de souci, je t\'attends.',
      },
      next: 'yuan-leave',
    },
    'yuan-leave': {
      id: 'yuan-leave',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: {
        hanzi: '我们叫滴滴去酒店吧。',
        pinyin: 'wǒmen jiào Dīdī qù jiǔdiàn ba.',
        translation: 'On prend un DiDi jusqu\'a l\'hotel ?',
      },
      choices: [
        {
          label: 'Accepter',
          utterance: { hanzi: '好的。', pinyin: 'hǎo de.', translation: 'D\'accord.' },
          next: 'end-ok',
          xp: 5,
        },
        {
          label: 'Preferer le metro',
          utterance: { hanzi: '我想坐地铁。', pinyin: 'wǒ xiǎng zuò dìtiě.', translation: 'Je prefere le metro.' },
          next: 'end-metro',
          xp: 8,
        },
      ],
    },
    'end-ok': {
      id: 'end-ok',
      speaker: 'narrator',
      end: {
        title: 'Premier echange reussi',
        summary: "Yuán hele un DiDi. Tu glisses ta valise dans le coffre. Bienvenue en Chine.",
        xp: 25,
      },
    },
    'end-metro': {
      id: 'end-metro',
      speaker: 'narrator',
      end: {
        title: 'Cap sur la ligne 10',
        summary: "Vous descendez au sous-sol. Yuán te montre comment scanner le code QR au tourniquet.",
        xp: 30,
      },
    },
  },
};
