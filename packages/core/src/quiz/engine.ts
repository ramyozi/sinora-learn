import type { Word } from '@sinora-learn/content';

import { generateComprehension } from './modules/comprehension';
import { generateWriting } from './modules/writing';
import { generateToneId, canGenerateToneId } from './modules/tone-id';
import { generateFillBlank, canGenerateFillBlank } from './modules/fill-blank';
import { generateReorder, canGenerateReorder } from './modules/reorder';
import { generateMatching } from './modules/matching';
import type {
  EvalResult,
  QuizAnswer,
  QuizQuestion,
  QuizQuestionKind,
} from './types';

export type QuizStrategy =
  | 'comprehension'
  | 'writing'
  | 'tone-id'
  | 'fill-blank'
  | 'reorder'
  | 'matching'
  | 'mixed';

export interface QuizGenerateOpts {
  /** Vocabulaire de source pour la génération. */
  words: Word[];
  /** Nombre de questions attendues (best-effort). */
  count: number;
  /** Stratégie de mélange. `mixed` choisit intelligemment selon ce que les mots permettent. */
  strategy?: QuizStrategy;
}

/**
 * Construit une session de quiz à partir d'un set de mots.
 *
 * Si le mode pur ne peut pas générer assez de questions (ex: `tone-id`
 * exige `tonePattern` non vide), on retombe sur `comprehension` pour
 * compléter — l'objectif est de toujours servir `count` questions
 * quand c'est possible.
 */
export function buildQuiz(opts: QuizGenerateOpts): QuizQuestion[] {
  const { words, count, strategy = 'mixed' } = opts;
  if (words.length === 0 || count <= 0) return [];

  if (strategy === 'mixed') {
    return buildMixed(words, count);
  }

  // Stratégie pure — un seul kind avec fallback comprehension.
  const generated = generatePure(strategy, words, count);
  if (generated.length >= count) return generated.slice(0, count);
  const fillerCount = count - generated.length;
  const used = new Set(generated.map((q) => 'wordId' in q ? q.wordId : undefined).filter(Boolean));
  const remaining = words.filter((w) => !used.has(w.id));
  const filler = generateComprehension(remaining.length > 0 ? remaining : words, { count: fillerCount });
  return [...generated, ...filler];
}

function generatePure(
  strategy: Exclude<QuizStrategy, 'mixed'>,
  words: Word[],
  count: number,
): QuizQuestion[] {
  switch (strategy) {
    case 'comprehension':
      return generateComprehension(words, { count });
    case 'writing':
      return generateWriting(words, { count });
    case 'tone-id':
      return generateToneId(words, { count });
    case 'fill-blank':
      return generateFillBlank(words, { count });
    case 'reorder':
      return generateReorder(words, { count });
    case 'matching':
      return generateMatching(words, { count });
  }
}

/**
 * Mélange éducatif : varie les types selon les capacités du vocab.
 *
 * Priorise les types riches (tone, fill, reorder) quand le mot
 * porte les métadonnées pour, et complète au QCM pour le reste.
 */
function buildMixed(words: Word[], count: number): QuizQuestion[] {
  const slots: QuizQuestion[] = [];
  // 1/4 tone-id si possible, 1/4 fill, 1/4 reorder, reste = comprehension
  const targetTone = Math.floor(count / 4);
  const targetFill = Math.floor(count / 4);
  const targetReorder = Math.floor(count / 4);

  if (targetTone > 0) {
    const toneEligible = words.filter(canGenerateToneId);
    if (toneEligible.length > 0) {
      slots.push(...generateToneId(toneEligible, { count: targetTone }));
    }
  }
  if (targetFill > 0) {
    const fillEligible = words.filter(canGenerateFillBlank);
    if (fillEligible.length > 0) {
      slots.push(...generateFillBlank(fillEligible, { count: targetFill, distractorPool: words }));
    }
  }
  if (targetReorder > 0) {
    const reorderEligible = words.filter(canGenerateReorder);
    if (reorderEligible.length > 0) {
      slots.push(...generateReorder(reorderEligible, { count: targetReorder }));
    }
  }

  const remaining = count - slots.length;
  if (remaining > 0) {
    const used = new Set(
      slots.map((q) => ('wordId' in q ? q.wordId : undefined)).filter(Boolean),
    );
    const pool = words.filter((w) => !used.has(w.id));
    slots.push(
      ...generateComprehension(pool.length > 0 ? pool : words, { count: remaining }),
    );
  }

  return shuffle(slots).slice(0, count);
}

/**
 * Évalue une réponse contre la question correspondante.
 *
 * `correct` est binaire (sauf writing qui retourne un score 0-100).
 * `score` est utile pour les agrégats côté lesson runner.
 */
export function evaluate(q: QuizQuestion, a: QuizAnswer): EvalResult {
  if (q.kind !== a.kind) {
    return { correct: false, score: 0, feedback: 'Type de réponse incompatible.' };
  }

  switch (q.kind) {
    case 'comprehension': {
      const ans = a as Extract<QuizAnswer, { kind: 'comprehension' }>;
      const correct = ans.choice === q.correct;
      return { correct, score: correct ? 100 : 0 };
    }
    case 'writing': {
      const ans = a as Extract<QuizAnswer, { kind: 'writing' }>;
      const passed = ans.score >= 50;
      return { correct: passed, score: ans.score };
    }
    case 'tone-id': {
      const ans = a as Extract<QuizAnswer, { kind: 'tone-id' }>;
      const correct = ans.tone === q.correctTone;
      return { correct, score: correct ? 100 : 0 };
    }
    case 'fill-blank': {
      const ans = a as Extract<QuizAnswer, { kind: 'fill-blank' }>;
      const correct = ans.choice === q.correct;
      return { correct, score: correct ? 100 : 0 };
    }
    case 'reorder': {
      const ans = a as Extract<QuizAnswer, { kind: 'reorder' }>;
      const correct =
        ans.order.length === q.correctOrder.length &&
        ans.order.every((p, i) => p === q.correctOrder[i]);
      return { correct, score: correct ? 100 : 0 };
    }
    case 'matching': {
      const ans = a as Extract<QuizAnswer, { kind: 'matching' }>;
      const total = q.correctMapping.length;
      const hits = ans.mapping.filter((m, i) => m === q.correctMapping[i]).length;
      const score = total > 0 ? Math.round((hits / total) * 100) : 0;
      return { correct: hits === total, score };
    }
  }
}

/** Liste des kinds disponibles en V2. */
export const QUIZ_KINDS: QuizQuestionKind[] = [
  'comprehension',
  'writing',
  'tone-id',
  'fill-blank',
  'reorder',
  'matching',
];

// ---- helpers ----

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
