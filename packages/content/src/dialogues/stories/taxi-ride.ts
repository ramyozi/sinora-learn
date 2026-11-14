import type { Story } from '../story-types';

export const taxiRideStory: Story = {
  id: 'taxi-ride',
  start: 'arrive',
  characters: ['wang'],
  vocabIds: ['g-hello', 't-goto', 'h-hotel', 'tx-stophere', 'p-howmuch', 'g-thanks'],
  nodes: {
    arrive: {
      id: 'arrive',
      speaker: 'narrator',
      background: 'station-night',
      note: 'Soir tombant. Gare de Pékin. Tu lèves la main, un taxi s\'arrête le long du trottoir.',
      next: 'driver-greet',
    },
    'driver-greet': {
      id: 'driver-greet',
      speaker: 'npc',
      speakerName: 'Wang Shifu',
      characterId: 'wang',
      background: 'taxi-night',
      line: { hanzi: '你好，去哪里？', pinyin: 'nǐ hǎo, qù nǎli?', translation: 'Bonjour, où allez-vous ?' },
      choices: [
        {
          label: 'Donner le nom de l\'hôtel',
          utterance: { hanzi: '去酒店。', pinyin: 'qù jiǔdiàn.', translation: 'À l\'hôtel.' },
          next: 'driver-ok',
          xp: 10,
        },
        {
          label: 'Montrer l\'adresse sur le téléphone',
          next: 'driver-ok',
        },
      ],
    },
    'driver-ok': {
      id: 'driver-ok',
      speaker: 'npc',
      speakerName: 'Wang Shifu',
      characterId: 'wang',
      background: 'taxi-night',
      line: { hanzi: '好的。', pinyin: 'hǎo de.', translation: 'D\'accord.' },
      next: 'arrive-hotel',
    },
    'arrive-hotel': {
      id: 'arrive-hotel',
      speaker: 'narrator',
      background: 'hotel-front',
      note: 'Dix minutes plus tard, le taxi s\'arrête devant l\'hôtel.',
      next: 'ask-price',
    },
    'ask-price': {
      id: 'ask-price',
      speaker: 'user',
      background: 'hotel-front',
      choices: [
        {
          label: 'Demander combien',
          utterance: { hanzi: '多少钱？', pinyin: 'duōshao qián?', translation: 'Combien ?' },
          next: 'price',
          xp: 10,
        },
      ],
    },
    price: {
      id: 'price',
      speaker: 'npc',
      speakerName: 'Wang Shifu',
      characterId: 'wang',
      background: 'hotel-front',
      line: { hanzi: '三十五元。', pinyin: 'sānshíwǔ yuán.', translation: 'Trente-cinq yuans.' },
      next: 'pay',
    },
    pay: {
      id: 'pay',
      speaker: 'user',
      background: 'hotel-front',
      choices: [
        {
          label: 'Payer avec WeChat',
          utterance: { hanzi: '微信。', pinyin: 'wēixìn.', translation: 'WeChat.' },
          next: 'thanks-end',
          xp: 8,
        },
        {
          label: 'Payer en espèces',
          utterance: { hanzi: '现金。', pinyin: 'xiànjīn.', translation: 'En espèces.' },
          next: 'thanks-end',
          xp: 8,
        },
      ],
    },
    'thanks-end': {
      id: 'thanks-end',
      speaker: 'user',
      background: 'hotel-front',
      choices: [
        {
          label: 'Remercier et descendre',
          utterance: { hanzi: '谢谢，再见！', pinyin: 'xièxie, zàijiàn!', translation: 'Merci, au revoir !' },
          next: 'end',
          xp: 5,
        },
      ],
    },
    end: {
      id: 'end',
      speaker: 'narrator',
      background: 'hotel-front',
      end: {
        title: 'Première course en taxi',
        summary: 'Tu as donné une destination, demandé le prix, payé. Une étape de plus dans l\'autonomie.',
        xp: 35,
      },
    },
  },
};
