import type { Word } from '../types';

/**
 * Paiement — combien, espèces, devises.
 *
 * Le pack `wechat-alipay.ts` (V2) couvre le paiement mobile en détail.
 */
export const PAYMENT_WORDS: Word[] = [
  {
    id: 'p-howmuch',
    hanzi: '多少钱',
    pinyin: 'duōshao qián',
    translation: 'combien ?',
    category: 'payment',
    difficulty: 'easy',
    hsk: 1,
    tonePattern: [1, 5, 2],
  },
  {
    id: 'p-money',
    hanzi: '钱',
    pinyin: 'qián',
    translation: 'argent',
    category: 'payment',
    difficulty: 'starter',
    hsk: 1,
    tonePattern: [2],
  },
  {
    id: 'p-yuan',
    hanzi: '元',
    pinyin: 'yuán',
    translation: 'yuan',
    category: 'payment',
    difficulty: 'starter',
    hsk: 1,
    tonePattern: [2],
  },
  {
    id: 'p-wechat',
    hanzi: '微信',
    pinyin: 'wēixìn',
    translation: 'WeChat',
    category: 'payment',
    difficulty: 'easy',
    tonePattern: [1, 4],
    literal: 'micro-message',
  },
  {
    id: 'p-alipay',
    hanzi: '支付宝',
    pinyin: 'zhīfùbǎo',
    translation: 'Alipay',
    category: 'payment',
    difficulty: 'easy',
    tonePattern: [1, 4, 3],
  },
  {
    id: 'p-cash',
    hanzi: '现金',
    pinyin: 'xiànjīn',
    translation: 'espèces',
    category: 'payment',
    difficulty: 'medium',
    tonePattern: [4, 1],
  },
];
