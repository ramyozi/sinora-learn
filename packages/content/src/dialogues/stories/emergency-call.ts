import type { Story } from '../story-types';

export const emergencyCallStory: Story = {
  id: 'emergency-call',
  start: 'incident',
  characters: ['yuan'],
  vocabIds: [
    'e-helpme',
    'e-110',
    'e-120',
    'e-hospital',
    'e-stolen',
    'e-embassy',
  ],
  nodes: {
    incident: {
      id: 'incident',
      speaker: 'narrator',
      background: 'street-night',
      note: "Rue mal eclairee. Tu viens de t'apercevoir que ton sac n'est plus la. Yuán arrive en courant. Il faut agir vite.",
      next: 'yuan-what',
    },
    'yuan-what': {
      id: 'yuan-what',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: { hanzi: '怎么了？', pinyin: 'zěnme le?', translation: "Que s'est-il passe ?" },
      choices: [
        {
          label: 'Dire qu\'on t\'a vole le sac',
          utterance: { hanzi: '我的包被偷了。', pinyin: 'wǒ de bāo bèi tōu le.', translation: 'On m\'a vole le sac.' },
          next: 'yuan-call-110',
          xp: 12,
        },
        {
          label: 'Dire que tu es perdu',
          utterance: { hanzi: '我迷路了。', pinyin: 'wǒ mí lù le.', translation: 'Je suis perdu.' },
          next: 'yuan-call-110',
          xp: 6,
        },
      ],
    },
    'yuan-call-110': {
      id: 'yuan-call-110',
      speaker: 'npc',
      speakerName: 'Yuán',
      characterId: 'yuan',
      line: { hanzi: '我们打一一零。', pinyin: 'wǒmen dǎ yāo yāo líng.', translation: 'On appelle le 110.' },
      next: 'police-pickup',
    },
    'police-pickup': {
      id: 'police-pickup',
      speaker: 'npc',
      speakerName: 'Police',
      line: { hanzi: '您好，请说。', pinyin: 'nín hǎo, qǐng shuō.', translation: 'Bonjour, parlez.' },
      choices: [
        {
          label: "Donner ta localisation",
          utterance: { hanzi: '我在朝阳区。', pinyin: 'wǒ zài Cháoyáng qū.', translation: 'Je suis dans le quartier Chaoyang.' },
          next: 'police-info',
          xp: 10,
        },
        {
          label: 'Dire qu\'il faut une ambulance',
          utterance: { hanzi: '请叫救护车。', pinyin: 'qǐng jiào jiùhùchē.', translation: 'Envoyez une ambulance.' },
          next: 'police-info',
          xp: 12,
        },
      ],
    },
    'police-info': {
      id: 'police-info',
      speaker: 'npc',
      speakerName: 'Police',
      line: { hanzi: '请在原地等。', pinyin: 'qǐng zài yuándì děng.', translation: "Restez sur place." },
      next: 'end-ok',
    },
    'end-ok': {
      id: 'end-ok',
      speaker: 'narrator',
      end: {
        title: 'Les secours arrivent',
        summary: "Cinq minutes plus tard, une voiture s'arrete. Yuán souffle. Tu as su demander de l'aide en chinois.",
        xp: 40,
      },
    },
  },
};
