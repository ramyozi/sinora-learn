import type { Story } from '../story-types';

export const hotelCheckinStory: Story = {
  id: 'hotel-checkin',
  start: 'lobby',
  characters: ['anna'],
  vocabIds: [
    'h-hotel',
    'h-room',
    'h-key',
    'h-wifi',
    'ap-passport',
    'g-thanks',
  ],
  nodes: {
    lobby: {
      id: 'lobby',
      speaker: 'narrator',
      background: 'hotel-lobby',
      note: "Lobby d'un petit hotel a Shanghai. Anna, ton amie etudiante, est venue te conseiller pour le check-in. La reception te sourit poliment.",
      next: 'reception-greet',
    },
    'reception-greet': {
      id: 'reception-greet',
      speaker: 'npc',
      speakerName: 'Reception',
      line: {
        hanzi: '你好，请出示护照。',
        pinyin: 'nǐ hǎo, qǐng chūshì hùzhào.',
        translation: 'Bonjour, montrez votre passeport s\'il vous plait.',
      },
      choices: [
        {
          label: 'Tendre le passeport',
          utterance: { hanzi: '给你。', pinyin: 'gěi nǐ.', translation: 'Le voici.' },
          next: 'reception-room',
          xp: 6,
        },
        {
          label: 'Demander a Anna ce qu\'il faut faire',
          next: 'anna-help',
        },
      ],
    },
    'anna-help': {
      id: 'anna-help',
      speaker: 'npc',
      speakerName: 'Anna',
      characterId: 'anna',
      line: {
        hanzi: '她要看你的护照。',
        pinyin: 'tā yào kàn nǐ de hùzhào.',
        translation: 'Elle veut voir ton passeport.',
      },
      next: 'reception-room',
    },
    'reception-room': {
      id: 'reception-room',
      speaker: 'npc',
      speakerName: 'Reception',
      line: {
        hanzi: '一个晚上一个房间，对吗？',
        pinyin: 'yí gè wǎnshàng yí gè fángjiān, duì ma?',
        translation: 'Une nuit, une chambre, c\'est ca ?',
      },
      choices: [
        {
          label: 'Confirmer',
          utterance: { hanzi: '对，谢谢。', pinyin: 'duì, xièxie.', translation: 'Oui, merci.' },
          next: 'reception-wifi',
          xp: 8,
        },
        {
          label: 'Demander deux nuits',
          utterance: { hanzi: '两个晚上。', pinyin: 'liǎng gè wǎnshàng.', translation: 'Deux nuits.' },
          next: 'reception-wifi',
          xp: 10,
        },
      ],
    },
    'reception-wifi': {
      id: 'reception-wifi',
      speaker: 'npc',
      speakerName: 'Reception',
      line: {
        hanzi: '钥匙在这里。Wi-Fi 的密码在卡上。',
        pinyin: 'yàoshi zài zhèlǐ. Wi-Fi de mìmǎ zài kǎ shàng.',
        translation: 'La cle. Le mot de passe Wi-Fi est sur la carte.',
      },
      choices: [
        {
          label: 'Remercier et monter',
          utterance: { hanzi: '太好了，谢谢！', pinyin: 'tài hǎo le, xièxie!', translation: 'Parfait, merci !' },
          next: 'end-ok',
          xp: 8,
        },
      ],
    },
    'end-ok': {
      id: 'end-ok',
      speaker: 'narrator',
      end: {
        title: 'Tu as ta cle',
        summary: 'Anna te fait un clin d\'oeil. "Tu vois, tu peux." L\'ascenseur monte au cinquieme.',
        xp: 30,
      },
    },
  },
};
