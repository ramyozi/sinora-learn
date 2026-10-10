/**
 * Quiz engine V2 — types unions.
 *
 * Chaque question expose un `kind` discriminant. Les générateurs vivent
 * dans `./modules/<kind>.ts`. L'évaluation est centralisée dans `engine.ts`.
 *
 * Backward-compatible : `comprehension` et `writing` couvrent ce que V1
 * faisait inline dans le lesson runner.
 */

export type QuizQuestionKind =
  | 'comprehension'
  | 'writing'
  | 'tone-id'
  | 'fill-blank'
  | 'reorder'
  | 'matching';

/**
 * Question V1 : QCM "que signifie X ?".
 */
export interface ComprehensionQuestion {
  kind: 'comprehension';
  id: string;
  prompt: string;
  promptHanzi: string;
  promptPinyin: string;
  options: string[];
  correct: string;
  wordId?: string;
}

/**
 * Question V1 : tracer un caractère.
 */
export interface WritingQuestion {
  kind: 'writing';
  id: string;
  prompt: string;
  character: string;
  pinyin: string;
  meaning: string;
  wordId?: string;
}

/**
 * Question V2 — identifier le ton d'une syllabe.
 *
 * On demande le ton de la syllabe `syllableIndex` du mot. Pour un mot
 * mono-syllabique, syllableIndex est toujours 0. Le pinyin affiché est
 * dépourvu de marque de ton pour la syllabe ciblée afin de ne pas
 * révéler la réponse — les autres syllabes gardent leur ton.
 */
export interface ToneIdQuestion {
  kind: 'tone-id';
  id: string;
  prompt: string;
  hanzi: string;
  /** Pinyin avec un trou de ton sur la syllabe cible (ex: "ni hǎo" si on cherche le ton de 你). */
  pinyinMasked: string;
  /** Pinyin complet, révélé après réponse. */
  pinyinFull: string;
  /** Index de la syllabe cible (0-based). */
  syllableIndex: number;
  /** Tons attendus : 1, 2, 3, 4, ou 5 (neutre). */
  correctTone: 1 | 2 | 3 | 4 | 5;
  translation: string;
  wordId?: string;
}

/**
 * Question V2 — compléter une phrase en choisissant le mot manquant.
 *
 * On masque un mot dans une phrase d'exemple et on propose 3-4 candidats.
 */
export interface FillBlankQuestion {
  kind: 'fill-blank';
  id: string;
  prompt: string;
  /** Phrase complète segmentée autour du blanc. Le blanc est représenté par "___". */
  segments: string[];
  /** Pinyin complet de la phrase (pour aide), masque léger sur le mot blanc. */
  pinyin: string;
  translation: string;
  options: string[];
  correct: string;
  wordId?: string;
}

/**
 * Question V2 — remettre des morceaux de phrase dans l'ordre.
 *
 * Les `pieces` sont mélangés ; `correctOrder` donne la séquence attendue.
 * La granularité est par mot (segmentation chinoise heuristique).
 */
export interface ReorderQuestion {
  kind: 'reorder';
  id: string;
  prompt: string;
  pieces: string[];
  correctOrder: string[];
  pinyin: string;
  translation: string;
  wordId?: string;
}

/**
 * Question V2 — apparier 4-6 paires (hanzi ↔ traduction par défaut).
 *
 * Les `left` et `right` doivent être appariés selon les index :
 * pair `i` = `(left[i], right[i])`. Le générateur mélange les `right`
 * mais préserve l'ordre attendu via `correctMapping`.
 */
export interface MatchingQuestion {
  kind: 'matching';
  id: string;
  prompt: string;
  left: string[];
  right: string[];
  /** Pour chaque index de `left`, l'index correspondant dans `right`. */
  correctMapping: number[];
  /** Métadonnée optionnelle : type d'appariement. */
  mode: 'hanzi-translation' | 'pinyin-translation' | 'hanzi-pinyin';
}

export type QuizQuestion =
  | ComprehensionQuestion
  | WritingQuestion
  | ToneIdQuestion
  | FillBlankQuestion
  | ReorderQuestion
  | MatchingQuestion;

/**
 * Réponses possibles selon le type de question.
 */
export type QuizAnswer =
  | { kind: 'comprehension'; choice: string }
  | { kind: 'writing'; score: number }
  | { kind: 'tone-id'; tone: 1 | 2 | 3 | 4 | 5 }
  | { kind: 'fill-blank'; choice: string }
  | { kind: 'reorder'; order: string[] }
  | { kind: 'matching'; mapping: number[] };

export interface EvalResult {
  correct: boolean;
  /** Score 0-100 pour les types continus (writing) ; sinon 0 ou 100. */
  score: number;
  /** Détails optionnels pour le feedback UI. */
  feedback?: string;
}
