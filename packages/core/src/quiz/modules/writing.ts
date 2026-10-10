import { HSK1_BY_HANZI, type Word } from '@sinora-learn/content';

import type { WritingQuestion } from '../types';

interface Opts {
  count: number;
}

/**
 * Génère N questions "Trace le caractère X".
 *
 * Ne sélectionne que les mots mono-caractère dont le hanzi est dans HSK1
 * (la seule liste pour laquelle on a les strokes via hanzi-writer).
 *
 * Retourne un tableau potentiellement plus court que `count` si peu de
 * mots qualifient — l'engine gère le fallback.
 */
export function generateWriting(words: Word[], opts: Opts): WritingQuestion[] {
  const writable = words.filter(
    (w) => Array.from(w.hanzi).length === 1 && HSK1_BY_HANZI[w.hanzi],
  );
  if (writable.length === 0) return [];

  const sample = pickN(writable, opts.count);

  return sample.map((w, i) => ({
    kind: 'writing',
    id: `write-${w.id}-${i}`,
    prompt: 'Écris ce caractère',
    character: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.translation,
    wordId: w.id,
  }));
}

function pickN<T>(arr: T[], n: number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a.slice(0, Math.min(n, a.length));
}
