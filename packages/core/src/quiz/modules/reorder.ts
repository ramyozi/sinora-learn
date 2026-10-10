import type { Word } from '@sinora-learn/content';

import type { ReorderQuestion } from '../types';

interface Opts {
  count: number;
}

const PUNCTUATION = /[。！？，、]/g;
const MIN_PIECES = 3;
const MAX_PIECES = 7;

/**
 * Vérifie qu'un mot peut générer une question de remise en ordre.
 *
 * Exige une phrase d'exemple suffisamment longue (>= 3 caractères
 * une fois la ponctuation enlevée) et pas trop longue (<= 7) pour
 * rester gérable côté UI.
 */
export function canGenerateReorder(word: Word): boolean {
  if (!word.example?.hanzi) return false;
  const pieces = segment(word.example.hanzi);
  return pieces.length >= MIN_PIECES && pieces.length <= MAX_PIECES;
}

/**
 * Génère N questions de remise en ordre.
 *
 * La phrase d'exemple est découpée en caractères (segmentation
 * grossière, suffisante pour des phrases courtes). La ponctuation
 * est ignorée. Les pieces sont mélangés en garantissant que l'ordre
 * mélangé est différent de l'original.
 */
export function generateReorder(words: Word[], opts: Opts): ReorderQuestion[] {
  const eligible = words.filter(canGenerateReorder);
  if (eligible.length === 0) return [];
  const sample = pickN(eligible, opts.count);

  return sample.map((w, i) => buildQuestion(w, i));
}

function buildQuestion(word: Word, salt: number): ReorderQuestion {
  const correctOrder = segment(word.example!.hanzi);
  let pieces = shuffle(correctOrder);
  // Garantit un ordre différent.
  if (sameOrder(pieces, correctOrder)) {
    pieces = rotate(correctOrder, 1);
  }
  return {
    kind: 'reorder',
    id: `reorder-${word.id}-${salt}`,
    prompt: "Remets la phrase dans l'ordre",
    pieces,
    correctOrder,
    pinyin: word.example!.pinyin,
    translation: word.example!.translation,
    wordId: word.id,
  };
}

/** Segmente une phrase chinoise par caractère, en retirant la ponctuation. */
function segment(sentence: string): string[] {
  const cleaned = sentence.replace(PUNCTUATION, '').trim();
  return Array.from(cleaned);
}

function sameOrder(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((x, i) => x === b[i]);
}

function rotate<T>(arr: T[], by: number): T[] {
  const n = arr.length;
  return arr.slice(by % n).concat(arr.slice(0, by % n));
}

function pickN<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, Math.min(n, arr.length));
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
