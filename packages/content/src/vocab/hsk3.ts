import type { Word } from '../types';

/**
 * Pack HSK 3 - seed initial.
 *
 * Premiers ~30 mots HSK 3 pour amorcer la progression A2.
 * Vocabulaire choisi pour son utilite quotidienne et voyage.
 * Les ~270 mots restants viendront en V2.x.
 */
export const HSK3_WORDS: Word[] = [
  // Verbes courants A2
  { id: 'hsk3-finish', hanzi: '结束', pinyin: 'jiéshù', translation: 'terminer, finir', category: 'work', difficulty: 'medium', hsk: 3, tonePattern: [2, 4] },
  { id: 'hsk3-begin', hanzi: '开始', pinyin: 'kāishǐ', translation: 'commencer', category: 'work', difficulty: 'medium', hsk: 3, tonePattern: [1, 3] },
  { id: 'hsk3-choose', hanzi: '选择', pinyin: 'xuǎnzé', translation: 'choisir', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [3, 2] },
  { id: 'hsk3-decide', hanzi: '决定', pinyin: 'juédìng', translation: 'decider', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [2, 4] },
  { id: 'hsk3-understand', hanzi: '明白', pinyin: 'míngbai', translation: 'comprendre', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [2, 5] },
  { id: 'hsk3-explain', hanzi: '解释', pinyin: 'jiěshì', translation: 'expliquer', category: 'social', difficulty: 'hard', hsk: 3, tonePattern: [3, 4] },
  { id: 'hsk3-remember', hanzi: '记得', pinyin: 'jìde', translation: 'se souvenir', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [4, 5] },
  { id: 'hsk3-forget', hanzi: '忘记', pinyin: 'wàngjì', translation: 'oublier', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [4, 4], similarTo: ['hsk3-remember'] },
  { id: 'hsk3-change', hanzi: '改变', pinyin: 'gǎibiàn', translation: 'changer', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [3, 4] },
  { id: 'hsk3-continue', hanzi: '继续', pinyin: 'jìxù', translation: 'continuer', category: 'work', difficulty: 'medium', hsk: 3, tonePattern: [4, 4] },

  // Adjectifs A2
  { id: 'hsk3-important', hanzi: '重要', pinyin: 'zhòngyào', translation: 'important', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [4, 4] },
  { id: 'hsk3-safe', hanzi: '安全', pinyin: 'ānquán', translation: 'en securite', category: 'emergency', difficulty: 'medium', hsk: 3, tonePattern: [1, 2] },
  { id: 'hsk3-comfortable', hanzi: '舒服', pinyin: 'shūfu', translation: 'confortable', category: 'lifestyle', difficulty: 'easy', hsk: 3, tonePattern: [1, 5] },
  { id: 'hsk3-convenient', hanzi: '方便', pinyin: 'fāngbiàn', translation: 'pratique', category: 'lifestyle', difficulty: 'medium', hsk: 3, tonePattern: [1, 4] },
  { id: 'hsk3-difficult', hanzi: '难', pinyin: 'nán', translation: 'difficile', category: 'social', difficulty: 'easy', hsk: 3, tonePattern: [2] },
  { id: 'hsk3-easy-2', hanzi: '容易', pinyin: 'róngyì', translation: 'facile', category: 'social', difficulty: 'easy', hsk: 3, tonePattern: [2, 4], similarTo: ['hsk3-difficult'] },
  { id: 'hsk3-clean', hanzi: '干净', pinyin: 'gānjìng', translation: 'propre', category: 'lifestyle', difficulty: 'medium', hsk: 3, tonePattern: [1, 4] },
  { id: 'hsk3-dirty', hanzi: '脏', pinyin: 'zāng', translation: 'sale', category: 'lifestyle', difficulty: 'medium', hsk: 3, tonePattern: [1], similarTo: ['hsk3-clean'] },

  // Noms A2 voyage
  { id: 'hsk3-problem', hanzi: '问题', pinyin: 'wèntí', translation: 'probleme, question', category: 'social', difficulty: 'easy', hsk: 3, tonePattern: [4, 2] },
  { id: 'hsk3-answer-n', hanzi: '答案', pinyin: 'dá\'àn', translation: 'reponse', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [2, 4] },
  { id: 'hsk3-suitcase', hanzi: '行李箱', pinyin: 'xínglixiāng', translation: 'valise', category: 'airport', difficulty: 'medium', hsk: 3, tonePattern: [2, 5, 1] },
  { id: 'hsk3-passport-2', hanzi: '护照', pinyin: 'hùzhào', translation: 'passeport', category: 'airport', difficulty: 'easy', hsk: 3, tonePattern: [4, 4] },
  { id: 'hsk3-elevator', hanzi: '电梯', pinyin: 'diàntī', translation: 'ascenseur', category: 'hotel', difficulty: 'easy', hsk: 3, tonePattern: [4, 1] },
  { id: 'hsk3-internet', hanzi: '网络', pinyin: 'wǎngluò', translation: 'internet', category: 'internet', difficulty: 'medium', hsk: 3, tonePattern: [3, 4] },

  // Sentiments / opinions A2
  { id: 'hsk3-worry', hanzi: '担心', pinyin: 'dānxīn', translation: 's\'inquieter', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [1, 1] },
  { id: 'hsk3-surprise', hanzi: '吃惊', pinyin: 'chījīng', translation: 'etre surpris', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [1, 1] },
  { id: 'hsk3-relax', hanzi: '放心', pinyin: 'fàngxīn', translation: 'rassure, tranquille', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [4, 1] },
  { id: 'hsk3-interesting', hanzi: '有意思', pinyin: 'yǒu yìsi', translation: 'interessant', category: 'social', difficulty: 'easy', hsk: 3, tonePattern: [3, 4, 5] },

  // Connecteurs A2
  { id: 'hsk3-although', hanzi: '虽然', pinyin: 'suīrán', translation: 'bien que', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [1, 2] },
  { id: 'hsk3-while', hanzi: '一边', pinyin: 'yìbiān', translation: 'tout en, en meme temps', category: 'social', difficulty: 'medium', hsk: 3, tonePattern: [4, 1] },
];

export const HSK3_BY_ID: Record<string, Word> = Object.fromEntries(
  HSK3_WORDS.map((w) => [w.id, w]),
);
