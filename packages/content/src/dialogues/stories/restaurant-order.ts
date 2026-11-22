import type { Story } from '../story-types';

export const restaurantOrderStory: Story = {
  id: 'restaurant-order',
  start: 'enter',
  characters: ['liu'],
  vocabIds: ['g-hello', 'r-menu', 'r-tea', 'r-iwant', 'p-howmuch', 'g-thanks'],
  nodes: {
    enter: {
      id: 'enter',
      speaker: 'narrator',
      background: 'teahouse',
      note: 'Maison de thé, ruelle de Shanghai. La patronne lève les yeux du comptoir et te sourit.',
      next: 'greet',
    },
    greet: {
      id: 'greet',
      speaker: 'npc',
      speakerName: 'Madame Liu',
      characterId: 'liu',
      background: 'teahouse',
      line: { hanzi: '你好！', pinyin: 'nǐ hǎo!', translation: 'Bonjour !' },
      choices: [
        {
          label: 'Répondre poliment',
          utterance: { hanzi: '你好！', pinyin: 'nǐ hǎo!', translation: 'Bonjour !' },
          next: 'ask-menu',
          xp: 5,
        },
        {
          label: 'Sourire et attendre',
          next: 'silent-pass',
        },
      ],
    },
    'silent-pass': {
      id: 'silent-pass',
      speaker: 'npc',
      speakerName: 'Madame Liu',
      characterId: 'liu',
      background: 'teahouse',
      line: { hanzi: '你想要什么？', pinyin: 'nǐ xiǎng yào shénme?', translation: 'Que voulez-vous ?' },
      next: 'choose-drink',
    },
    'ask-menu': {
      id: 'ask-menu',
      speaker: 'npc',
      speakerName: 'Madame Liu',
      characterId: 'liu',
      background: 'teahouse',
      line: { hanzi: '这是菜单。', pinyin: 'zhè shì càidān.', translation: 'Voici le menu.' },
      next: 'choose-drink',
    },
    'choose-drink': {
      id: 'choose-drink',
      speaker: 'user',
      background: 'teahouse',
      choices: [
        {
          label: 'Commander un thé',
          utterance: { hanzi: '我要一个茶。', pinyin: 'wǒ yào yí ge chá.', translation: 'Je voudrais un thé.' },
          next: 'confirm-tea',
          xp: 10,
        },
        {
          label: 'Commander de l\'eau',
          utterance: { hanzi: '我要水。', pinyin: 'wǒ yào shuǐ.', translation: 'Je voudrais de l\'eau.' },
          next: 'confirm-water',
          xp: 8,
        },
      ],
    },
    'confirm-tea': {
      id: 'confirm-tea',
      speaker: 'npc',
      speakerName: 'Madame Liu',
      characterId: 'liu',
      background: 'teahouse',
      line: { hanzi: '好的。', pinyin: 'hǎo de.', translation: 'D\'accord.' },
      next: 'serve',
    },
    'confirm-water': {
      id: 'confirm-water',
      speaker: 'npc',
      speakerName: 'Madame Liu',
      characterId: 'liu',
      background: 'teahouse',
      line: { hanzi: '好的。', pinyin: 'hǎo de.', translation: 'D\'accord.' },
      next: 'serve',
    },
    serve: {
      id: 'serve',
      speaker: 'narrator',
      background: 'teahouse',
      note: 'Quelques instants plus tard, Madame Liu revient et dépose ta commande sur la table.',
      next: 'thank',
    },
    thank: {
      id: 'thank',
      speaker: 'user',
      background: 'teahouse',
      choices: [
        {
          label: 'Dire merci',
          utterance: { hanzi: '谢谢！', pinyin: 'xièxie!', translation: 'Merci !' },
          next: 'bill',
          xp: 5,
        },
        {
          label: 'Hocher la tête',
          next: 'bill',
        },
      ],
    },
    bill: {
      id: 'bill',
      speaker: 'user',
      background: 'teahouse',
      choices: [
        {
          label: 'Demander l\'addition',
          utterance: { hanzi: '买单。', pinyin: 'mǎidān.', translation: 'L\'addition.' },
          next: 'end',
          xp: 10,
        },
      ],
    },
    end: {
      id: 'end',
      speaker: 'narrator',
      background: 'teahouse',
      end: {
        title: 'Première commande réussie',
        summary: 'Tu viens de saluer, commander et remercier en chinois. Le premier vrai pas est fait.',
        xp: 30,
      },
    },
  },
};
