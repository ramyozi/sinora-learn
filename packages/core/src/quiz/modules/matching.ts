import type { Word } from '@sinora-learn/content';

import type { MatchingQuestion } from '../types';

interface Opts {
  count: number;
  /** Nombre de paires par question (par défaut 4, max 6). */
  pairsPerQuestion?: number;
  /** Mode d'appariement. */
  mode?: 'hanzi-translation' | 'pinyin-translation' | 'hanzi-pinyin';
}

const DEFAULT_PAIRS = 4;
const MAX_PAIRS = 6;

/**
 * Génère N questions d'appariement.
 *
 * Une question = un groupe de `pairsPerQuestion` paires à connecter.
 * Si le pool de mots est trop petit pour `count * pairs` mots distincts,
 * on génère moins de questions.
 */
export function generateMatching(words: Word[], opts: Opts): MatchingQuestion[] {
  const pairsPerQuestion = Math.min(opts.pairsPerQuestion ?? DEFAULT_PAIRS, MAX_PAIRS);
  if (words.length < pairsPerQuestion) return [];
  const mode = opts.mode ?? 'hanzi-translation';

  const questions: MatchingQuestion[] = [];
  const pool = shuffle(words);
  let cursor = 0;
  for (let i = 0; i < opts.count; i++) {
    if (cursor + pairsPerQuestion > pool.length) break;
    const slice = pool.slice(cursor, cursor + pairsPerQuestion);
    cursor += pairsPerQuestion;
    questions.push(buildQuestion(slice, mode, i));
  }
  return questions;
}

function buildQuestion(
  pairs: Word[],
  mode: 'hanzi-translation' | 'pinyin-translation' | 'hanzi-pinyin',
  salt: number,
): MatchingQuestion {
  const left = pairs.map((w) => projectLeft(w, mode));
  const rightCanonical = pairs.map((w) => projectRight(w, mode));

  // Mélange right en gardant trace du mapping correct.
  const indices = rightCanonical.map((_, i) => i);
  const shuffled = shuffle(indices);
  const right = shuffled.map((i) => rightCanonical[i]!);
  // correctMapping[i] = position dans `right` du bon partenaire pour `left[i]`.
  const correctMapping = left.map((_, i) => shuffled.indexOf(i));

  return {
    kind: 'matching',
    id: `match-${pairs.map((w) => w.id).join('-')}-${salt}`,
    prompt: promptFor(mode),
    left,
    right,
    correctMapping,
    mode,
  };
}

function projectLeft(
  w: Word,
  mode: 'hanzi-translation' | 'pinyin-translation' | 'hanzi-pinyin',
): string {
  switch (mode) {
    case 'hanzi-translation':
      return w.hanzi;
    case 'pinyin-translation':
      return w.pinyin;
    case 'hanzi-pinyin':
      return w.hanzi;
  }
}

function projectRight(
  w: Word,
  mode: 'hanzi-translation' | 'pinyin-translation' | 'hanzi-pinyin',
): string {
  switch (mode) {
    case 'hanzi-translation':
      return w.translation;
    case 'pinyin-translation':
      return w.translation;
    case 'hanzi-pinyin':
      return w.pinyin;
  }
}

function promptFor(
  mode: 'hanzi-translation' | 'pinyin-translation' | 'hanzi-pinyin',
): string {
  switch (mode) {
    case 'hanzi-translation':
      return 'Associe chaque caractère à sa traduction';
    case 'pinyin-translation':
      return 'Associe chaque pinyin à sa traduction';
    case 'hanzi-pinyin':
      return 'Associe chaque caractère à son pinyin';
  }
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
