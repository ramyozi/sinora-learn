import type { Word } from '../types';

/**
 * Grammar pack : connecteurs logiques, particules avancees, patterns
 * de question. Indispensables pour construire vraiment des phrases.
 *
 * Beaucoup d'entrees recouvrent HSK1-3 mais sont regroupees ici
 * pour usage pedagogique (le user veut comprendre la grammaire).
 */
export const GRAMMAR_WORDS: Word[] = [
  // Connecteurs
  { id: 'gr-and', hanzi: '和', pinyin: 'hé', translation: 'et (entre noms)', category: 'social', difficulty: 'starter', tonePattern: [2] },
  { id: 'gr-or', hanzi: '或者', pinyin: 'huòzhě', translation: 'ou bien', category: 'social', difficulty: 'medium', tonePattern: [4, 3] },
  { id: 'gr-but', hanzi: '但是', pinyin: 'dànshì', translation: 'mais', category: 'social', difficulty: 'easy', tonePattern: [4, 4] },
  { id: 'gr-however', hanzi: '可是', pinyin: 'kěshì', translation: 'cependant', category: 'social', difficulty: 'easy', tonePattern: [3, 4], similarTo: ['gr-but'] },
  { id: 'gr-because', hanzi: '因为', pinyin: 'yīnwèi', translation: 'parce que', category: 'social', difficulty: 'medium', tonePattern: [1, 4] },
  { id: 'gr-so', hanzi: '所以', pinyin: 'suǒyǐ', translation: 'donc, c\'est pourquoi', category: 'social', difficulty: 'medium', tonePattern: [3, 3] },
  { id: 'gr-also', hanzi: '也', pinyin: 'yě', translation: 'aussi', category: 'social', difficulty: 'starter', tonePattern: [3] },
  { id: 'gr-still-more', hanzi: '还', pinyin: 'hái', translation: 'encore, en plus', category: 'social', difficulty: 'easy', tonePattern: [2] },
  { id: 'gr-and-then', hanzi: '然后', pinyin: 'ránhòu', translation: 'puis, ensuite', category: 'social', difficulty: 'medium', tonePattern: [2, 4] },
  { id: 'gr-first', hanzi: '先', pinyin: 'xiān', translation: 'd\'abord', category: 'social', difficulty: 'easy', tonePattern: [1] },
  { id: 'gr-after', hanzi: '以后', pinyin: 'yǐhòu', translation: 'apres', category: 'time', difficulty: 'easy', tonePattern: [3, 4] },
  { id: 'gr-before', hanzi: '以前', pinyin: 'yǐqián', translation: 'avant', category: 'time', difficulty: 'easy', tonePattern: [3, 2], similarTo: ['gr-after'] },
  { id: 'gr-then', hanzi: '就', pinyin: 'jiù', translation: 'alors, justement', category: 'social', difficulty: 'medium', tonePattern: [4] },
  { id: 'gr-only-then', hanzi: '才', pinyin: 'cái', translation: 'seulement alors', category: 'social', difficulty: 'medium', tonePattern: [2] },

  // Conditions
  { id: 'gr-if', hanzi: '如果', pinyin: 'rúguǒ', translation: 'si (condition)', category: 'social', difficulty: 'medium', tonePattern: [2, 3] },
  { id: 'gr-then-result', hanzi: '就会', pinyin: 'jiù huì', translation: 'alors (va se passer)', category: 'social', difficulty: 'medium', tonePattern: [4, 4] },
  { id: 'gr-otherwise', hanzi: '不然', pinyin: 'bùrán', translation: 'sinon', category: 'social', difficulty: 'hard', tonePattern: [4, 2] },

  // Patterns interrogatifs
  { id: 'gr-q-ma', hanzi: '吗', pinyin: 'ma', translation: 'particule oui/non', category: 'social', difficulty: 'starter', tonePattern: [5] },
  { id: 'gr-q-ne', hanzi: '呢', pinyin: 'ne', translation: 'et toi ? particule relance', category: 'social', difficulty: 'starter', tonePattern: [5] },
  { id: 'gr-q-or-not', hanzi: '是不是', pinyin: 'shì bu shì', translation: 'est-ce que oui ou non', category: 'social', difficulty: 'medium', tonePattern: [4, 5, 4] },
  { id: 'gr-q-want', hanzi: '要不要', pinyin: 'yào bu yào', translation: 'tu veux ou pas', category: 'social', difficulty: 'medium', tonePattern: [4, 5, 4] },
  { id: 'gr-q-suggestion', hanzi: '怎么样', pinyin: 'zěnmeyàng', translation: 'ca donne quoi ?', category: 'social', difficulty: 'easy', tonePattern: [3, 5, 4] },

  // Comparaison
  { id: 'gr-than', hanzi: '比', pinyin: 'bǐ', translation: 'plus que', category: 'social', difficulty: 'medium', tonePattern: [3] },
  { id: 'gr-as-as', hanzi: '一样', pinyin: 'yíyàng', translation: 'pareil, identique', category: 'social', difficulty: 'medium', tonePattern: [2, 4] },
  { id: 'gr-more', hanzi: '更', pinyin: 'gèng', translation: 'encore plus', category: 'social', difficulty: 'medium', tonePattern: [4] },
  { id: 'gr-most', hanzi: '最', pinyin: 'zuì', translation: 'le plus, super', category: 'social', difficulty: 'easy', tonePattern: [4] },

  // Particules d'aspect
  { id: 'gr-asp-past', hanzi: '了', pinyin: 'le', translation: 'particule accompli', category: 'social', difficulty: 'starter', tonePattern: [5] },
  { id: 'gr-asp-exp', hanzi: '过', pinyin: 'guo', translation: 'particule experience', category: 'social', difficulty: 'medium', tonePattern: [5] },
  { id: 'gr-asp-progressive', hanzi: '在', pinyin: 'zài', translation: 'particule progression (en train de)', category: 'social', difficulty: 'medium', tonePattern: [4] },
  { id: 'gr-asp-ongoing', hanzi: '着', pinyin: 'zhe', translation: 'particule etat continu', category: 'social', difficulty: 'medium', tonePattern: [5] },
];

export const GRAMMAR_BY_ID: Record<string, Word> = Object.fromEntries(
  GRAMMAR_WORDS.map((w) => [w.id, w]),
);
