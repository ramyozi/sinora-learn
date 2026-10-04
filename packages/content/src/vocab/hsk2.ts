import type { Word } from '../types';

/**
 * Pack HSK 2 — seed initial.
 *
 * Couvre les ~50 premiers mots HSK 2 les plus utiles, choisis pour leur
 * fréquence à l'oral et leur utilité voyage immédiate.
 * Les ~100 mots restants du HSK 2 officiel seront ajoutés au fil de la V2.
 */
export const HSK2_WORDS: Word[] = [
  // Verbes courants
  { id: 'hsk2-give', hanzi: '给', pinyin: 'gěi', translation: 'donner, pour', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [3] },
  { id: 'hsk2-help-v', hanzi: '帮忙', pinyin: 'bāngmáng', translation: 'donner un coup de main', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [1, 2] },
  { id: 'hsk2-run', hanzi: '跑', pinyin: 'pǎo', translation: 'courir', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [3] },
  { id: 'hsk2-walk', hanzi: '走', pinyin: 'zǒu', translation: 'marcher', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [3] },
  { id: 'hsk2-sleep', hanzi: '睡觉', pinyin: 'shuìjiào', translation: 'dormir', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [4, 4] },
  { id: 'hsk2-getup', hanzi: '起床', pinyin: 'qǐ chuáng', translation: 'se lever', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [3, 2] },
  { id: 'hsk2-close-v', hanzi: '关', pinyin: 'guān', translation: 'fermer', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [1] },
  { id: 'hsk2-introduce', hanzi: '介绍', pinyin: 'jièshào', translation: 'présenter', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [4, 4] },
  { id: 'hsk2-know-v', hanzi: '知道', pinyin: 'zhīdao', translation: 'savoir (info)', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [1, 5] },
  { id: 'hsk2-meet-v', hanzi: '认识', pinyin: 'rènshi', translation: 'connaître (qqn)', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [4, 5] },
  { id: 'hsk2-wait', hanzi: '等', pinyin: 'děng', translation: 'attendre', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [3] },
  { id: 'hsk2-find', hanzi: '找', pinyin: 'zhǎo', translation: 'chercher', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [3] },
  { id: 'hsk2-play', hanzi: '玩', pinyin: 'wán', translation: 'jouer, se divertir', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [2] },
  { id: 'hsk2-rest', hanzi: '休息', pinyin: 'xiūxi', translation: 'se reposer', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [1, 5] },
  { id: 'hsk2-arrive-v', hanzi: '到', pinyin: 'dào', translation: 'arriver, jusqu\'à', category: 'transport', difficulty: 'easy', hsk: 2, tonePattern: [4] },

  // Adjectifs
  { id: 'hsk2-long', hanzi: '长', pinyin: 'cháng', translation: 'long', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [2] },
  { id: 'hsk2-short', hanzi: '短', pinyin: 'duǎn', translation: 'court', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [3], similarTo: ['hsk2-long'] },
  { id: 'hsk2-new', hanzi: '新', pinyin: 'xīn', translation: 'nouveau', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [1] },
  { id: 'hsk2-old-thing', hanzi: '旧', pinyin: 'jiù', translation: 'vieux (objet)', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [4], similarTo: ['hsk2-new'] },
  { id: 'hsk2-busy', hanzi: '忙', pinyin: 'máng', translation: 'occupé', category: 'work', difficulty: 'easy', hsk: 2, tonePattern: [2] },
  { id: 'hsk2-tired', hanzi: '累', pinyin: 'lèi', translation: 'fatigué', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [4] },
  { id: 'hsk2-right', hanzi: '对', pinyin: 'duì', translation: 'correct, exact', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [4] },
  { id: 'hsk2-wrong', hanzi: '错', pinyin: 'cuò', translation: 'incorrect, faute', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [4], similarTo: ['hsk2-right'] },

  // Couleurs
  { id: 'hsk2-white', hanzi: '白色', pinyin: 'báisè', translation: 'blanc', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [2, 4] },
  { id: 'hsk2-black', hanzi: '黑色', pinyin: 'hēisè', translation: 'noir', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [1, 4] },
  { id: 'hsk2-red', hanzi: '红色', pinyin: 'hóngsè', translation: 'rouge', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [2, 4] },

  // Nourriture / boissons
  { id: 'hsk2-egg', hanzi: '鸡蛋', pinyin: 'jīdàn', translation: 'œuf', category: 'food', difficulty: 'easy', hsk: 2, tonePattern: [1, 4] },
  { id: 'hsk2-bread', hanzi: '面包', pinyin: 'miànbāo', translation: 'pain', category: 'food', difficulty: 'easy', hsk: 2, tonePattern: [4, 1] },
  { id: 'hsk2-milk', hanzi: '牛奶', pinyin: 'niúnǎi', translation: 'lait', category: 'drink', difficulty: 'easy', hsk: 2, tonePattern: [2, 3] },
  { id: 'hsk2-meat', hanzi: '肉', pinyin: 'ròu', translation: 'viande', category: 'food', difficulty: 'easy', hsk: 2, tonePattern: [4] },
  { id: 'hsk2-fish', hanzi: '鱼', pinyin: 'yú', translation: 'poisson', category: 'food', difficulty: 'easy', hsk: 2, tonePattern: [2] },
  { id: 'hsk2-coffee', hanzi: '咖啡', pinyin: 'kāfēi', translation: 'café', category: 'drink', difficulty: 'easy', hsk: 2, tonePattern: [1, 1] },

  // Temps
  { id: 'hsk2-time', hanzi: '时间', pinyin: 'shíjiān', translation: 'temps, moment', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [2, 1] },
  { id: 'hsk2-hour', hanzi: '小时', pinyin: 'xiǎoshí', translation: 'heure (durée)', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [3, 2] },
  { id: 'hsk2-early', hanzi: '早', pinyin: 'zǎo', translation: 'tôt', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [3] },
  { id: 'hsk2-late', hanzi: '晚', pinyin: 'wǎn', translation: 'tard', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [3], similarTo: ['hsk2-early'] },

  // Directions cardinales
  { id: 'hsk2-east', hanzi: '东', pinyin: 'dōng', translation: 'est', category: 'directions', difficulty: 'easy', hsk: 2, tonePattern: [1] },
  { id: 'hsk2-west', hanzi: '西', pinyin: 'xī', translation: 'ouest', category: 'directions', difficulty: 'easy', hsk: 2, tonePattern: [1], similarTo: ['hsk2-east'] },
  { id: 'hsk2-south', hanzi: '南', pinyin: 'nán', translation: 'sud', category: 'directions', difficulty: 'easy', hsk: 2, tonePattern: [2] },
  { id: 'hsk2-north', hanzi: '北', pinyin: 'běi', translation: 'nord', category: 'directions', difficulty: 'easy', hsk: 2, tonePattern: [3], similarTo: ['hsk2-south'] },

  // Lieux / vie quotidienne
  { id: 'hsk2-room', hanzi: '房间', pinyin: 'fángjiān', translation: 'pièce, chambre', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [2, 1] },
  { id: 'hsk2-road', hanzi: '路', pinyin: 'lù', translation: 'route, chemin', category: 'directions', difficulty: 'easy', hsk: 2, tonePattern: [4] },
  { id: 'hsk2-snow', hanzi: '雪', pinyin: 'xuě', translation: 'neige', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [3] },
  { id: 'hsk2-rain', hanzi: '下雨', pinyin: 'xià yǔ', translation: 'pleuvoir', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [4, 3] },

  // Famille / relations
  { id: 'hsk2-older-brother', hanzi: '哥哥', pinyin: 'gēge', translation: 'grand frère', category: 'family', difficulty: 'easy', hsk: 2, tonePattern: [1, 5] },
  { id: 'hsk2-older-sister', hanzi: '姐姐', pinyin: 'jiějie', translation: 'grande sœur', category: 'family', difficulty: 'easy', hsk: 2, tonePattern: [3, 5] },
  { id: 'hsk2-younger-brother', hanzi: '弟弟', pinyin: 'dìdi', translation: 'petit frère', category: 'family', difficulty: 'easy', hsk: 2, tonePattern: [4, 5] },
  { id: 'hsk2-younger-sister', hanzi: '妹妹', pinyin: 'mèimei', translation: 'petite sœur', category: 'family', difficulty: 'easy', hsk: 2, tonePattern: [4, 5] },

  // Particules
  { id: 'hsk2-ba', hanzi: '吧', pinyin: 'ba', translation: 'particule de suggestion', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [5] },
  { id: 'hsk2-guo', hanzi: '过', pinyin: 'guo', translation: 'particule (expérience passée)', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [5] },
];

export const HSK2_BY_ID: Record<string, Word> = Object.fromEntries(
  HSK2_WORDS.map((w) => [w.id, w]),
);
