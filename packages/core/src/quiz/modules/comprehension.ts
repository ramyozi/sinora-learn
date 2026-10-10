import type { Word } from '@sinora-learn/content';

import type { ComprehensionQuestion } from '../types';

interface Opts {
  count: number;
  /** Pool pour les distracteurs ; par défaut = `words` lui-même. */
  distractorPool?: Word[];
}

/**
 * Génère N questions "Que signifie X ?" QCM 4 options.
 *
 * Choisit en priorité les distracteurs sémantiquement proches via
 * `similarTo` quand disponible (V2). Sinon, mélange aléatoire.
 */
export function generateComprehension(words: Word[], opts: Opts): ComprehensionQuestion[] {
  if (words.length < 2) return [];
  const pool = opts.distractorPool ?? words;
  const sample = pickN(words, opts.count);

  return sample.map((correct, i) => {
    const distractors = chooseDistractors(correct, pool, 3);
    const options = shuffle([correct.translation, ...distractors.map((d) => d.translation)]);
    return {
      kind: 'comprehension',
      id: `comp-${correct.id}-${i}`,
      prompt: 'Que signifie',
      promptHanzi: correct.hanzi,
      promptPinyin: correct.pinyin,
      options,
      correct: correct.translation,
      wordId: correct.id,
    };
  });
}

function chooseDistractors(target: Word, pool: Word[], n: number): Word[] {
  const similar = (target.similarTo ?? [])
    .map((id) => pool.find((w) => w.id === id))
    .filter((w): w is Word => {
      if (!w) return false;
      return w.id !== target.id;
    });

  const rest = pool.filter(
    (w) => w.id !== target.id && !similar.some((s) => s.id === w.id),
  );

  return [...similar, ...shuffle(rest)].slice(0, n);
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
