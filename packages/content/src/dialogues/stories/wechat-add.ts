import type { Story } from '../story-types';

export const wechatAddStory: Story = {
  id: 'wechat-add',
  start: 'cafe',
  characters: ['anna'],
  vocabIds: [
    'wp-wechat',
    'wp-scan',
    'wp-miniprogram',
    'g-name',
    'g-thanks',
  ],
  nodes: {
    cafe: {
      id: 'cafe',
      speaker: 'narrator',
      background: 'cafe',
      note: "Petit cafe d'un quartier branche de Shanghai. Anna te presente sa colocataire chinoise, Xinyu. Vous prenez un cappuccino ensemble. C'est le moment de s'ajouter.",
      next: 'xinyu-greet',
    },
    'xinyu-greet': {
      id: 'xinyu-greet',
      speaker: 'npc',
      speakerName: 'Xinyu',
      line: { hanzi: '你好，我叫心雨。', pinyin: 'nǐ hǎo, wǒ jiào Xīnyǔ.', translation: 'Salut, je m\'appelle Xinyu.' },
      choices: [
        {
          label: 'Te presenter',
          utterance: { hanzi: '你好，我叫马克。', pinyin: 'nǐ hǎo, wǒ jiào Mǎkè.', translation: 'Salut, moi c\'est Marc.' },
          next: 'xinyu-add',
          xp: 8,
        },
      ],
    },
    'xinyu-add': {
      id: 'xinyu-add',
      speaker: 'npc',
      speakerName: 'Xinyu',
      line: { hanzi: '加个微信吧。', pinyin: 'jiā gè wēixìn ba.', translation: 'On s\'ajoute sur WeChat.' },
      choices: [
        {
          label: 'Accepter et montrer ton QR',
          utterance: { hanzi: '好的，扫我吧。', pinyin: 'hǎo de, sǎo wǒ ba.', translation: 'OK, scanne-moi.' },
          next: 'scan-step',
          xp: 12,
        },
        {
          label: 'Demander a la scanner',
          utterance: { hanzi: '我扫你。', pinyin: 'wǒ sǎo nǐ.', translation: 'Je te scanne.' },
          next: 'scan-step',
          xp: 10,
        },
      ],
    },
    'scan-step': {
      id: 'scan-step',
      speaker: 'narrator',
      note: 'Tu ouvres WeChat, le QR apparait. Xinyu pointe sa camera. Beep. Notification.',
      next: 'xinyu-confirm',
    },
    'xinyu-confirm': {
      id: 'xinyu-confirm',
      speaker: 'npc',
      speakerName: 'Xinyu',
      line: { hanzi: '好了！晚上聊。', pinyin: 'hǎo le! wǎnshang liáo.', translation: 'C\'est bon ! On se parle ce soir.' },
      end: {
        title: 'Nouveau contact',
        summary: "Anna te lance un sourire. 'Tu vas voir, elle envoie des memes h24.'",
        xp: 25,
      },
    },
  },
};
