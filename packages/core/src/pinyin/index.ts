/**
 * Helpers pinyin construits sur pinyin-pro.
 *
 * On encapsule la lib pour pouvoir la remplacer plus tard (pleco, jieba…)
 * sans casser les écrans.
 */

import { pinyin } from 'pinyin-pro';

export function toPinyin(hanzi: string): string {
  return pinyin(hanzi, { toneType: 'symbol' });
}

export function toPinyinNumeric(hanzi: string): string {
  return pinyin(hanzi, { toneType: 'num' });
}

export interface PinyinSyllable {
  hanzi: string;
  pinyin: string;
}

export function syllablize(hanzi: string): PinyinSyllable[] {
  const syllables = pinyin(hanzi, { toneType: 'symbol', type: 'array' }) as string[];
  return Array.from(hanzi).map((ch, i) => ({
    hanzi: ch,
    pinyin: syllables[i] ?? '',
  }));
}
