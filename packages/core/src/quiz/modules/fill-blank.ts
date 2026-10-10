import type { Word } from '@sinora-learn/content';

import type { FillBlankQuestion } from '../types';

interface Opts {
  count: number;
  /** Pool de mots pour les distracteurs. Par défaut = `words`. */
  distractorPool?: Word[];
}

/**
 * Vérifie qu'un mot peut générer une question à trou.
 *
 * Exige une phrase d'exemple ET que le hanzi du mot soit retrouvable
 * dans la phrase (pour positionner le trou correctement).
 */
export function canGenerateFillBlank(word: Word): boolean {
  if (!word.example?.hanzi) return false;
  return word.example.hanzi.includes(word.hanzi);
}

/**
 * Génère N questions "Complète la phrase" QCM 4 options.
 *
 * Pour chaque mot, on retire son hanzi de la phrase d'exemple, on garde
 * les morceaux autour, et on propose le mot + 3 distracteurs de longueur
 * comparable pris dans le pool.
 */
export function generateFillBlank(words: Word[], opts: Opts): FillBlankQuestion[] {
  const eligible = words.filter(canGenerateFillBlank);
  if (eligible.length === 0) return [];
  const pool = opts.distractorPool ?? words;
  const sample = pickN(eligible, opts.count);

  return sample
    .map((w, i) => buildQuestion(w, pool, i))
    .filter((q): q is FillBlankQuestion => q !== null);
}

function buildQuestion(word: Word, pool: Word[], salt: number): FillBlankQuestion | null {
  const sentence = word.example!.hanzi;
  // Split sur la première occurrence du hanzi cible.
  const idx = sentence.indexOf(word.hanzi);
  if (idx < 0) return null;
  const before = sentence.slice(0, idx);
  const after = sentence.slice(idx + word.hanzi.length);
  const segments = [before, '___', after];

  const distractors = pickDistractors(word, pool, 3);
  if (distractors.length < 3) return null;
  const options = shuffle([word.hanzi, ...distractors.map((d) => d.hanzi)]);

  return {
    kind: 'fill-blank',
    id: `fill-${word.id}-${salt}`,
    prompt: 'Complète la phrase',
    segments,
    pinyin: word.example!.pinyin,
    translation: word.example!.translation,
    options,
    correct: word.hanzi,
    wordId: word.id,
  };
}

/**
 * Choisit des distracteurs de longueur similaire (en caractères),
 * en priorisant `similarTo` si dispo.
 */
function pickDistractors(target: Word, pool: Word[], n: number): Word[] {
  const targetLen = Array.from(target.hanzi).length;
  const similar = (target.similarTo ?? [])
    .map((id) => pool.find((w) => w.id === id))
    .filter((w): w is Word => {
      if (!w) return false;
      return w.id !== target.id;
    });

  const sameLen = pool.filter(
    (w) =>
      w.id !== target.id &&
      Array.from(w.hanzi).length === targetLen &&
      !similar.some((s) => s.id === w.id),
  );

  const rest = pool.filter(
    (w) =>
      w.id !== target.id &&
      Array.from(w.hanzi).length !== targetLen &&
      !similar.some((s) => s.id === w.id),
  );

  return [...similar, ...shuffle(sameLen), ...shuffle(rest)].slice(0, n);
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
