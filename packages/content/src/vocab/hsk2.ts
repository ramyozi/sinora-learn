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

  // Verbes HSK2 supplementaires
  { id: 'hsk2-sing', hanzi: '唱歌', pinyin: 'chàng gē', translation: 'chanter', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [4, 1] },
  { id: 'hsk2-dance', hanzi: '跳舞', pinyin: 'tiào wǔ', translation: 'danser', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [4, 3] },
  { id: 'hsk2-swim', hanzi: '游泳', pinyin: 'yóu yǒng', translation: 'nager', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [2, 3] },
  { id: 'hsk2-play-ball', hanzi: '踢足球', pinyin: 'tī zúqiú', translation: 'jouer au foot', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [1, 2, 2] },
  { id: 'hsk2-play-bask', hanzi: '打篮球', pinyin: 'dǎ lánqiú', translation: 'jouer au basket', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [3, 2, 2] },
  { id: 'hsk2-run-v', hanzi: '跑步', pinyin: 'pǎo bù', translation: 'courir', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [3, 4] },
  { id: 'hsk2-travel', hanzi: '旅游', pinyin: 'lǚyóu', translation: 'voyager', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [3, 2] },
  { id: 'hsk2-prepare', hanzi: '准备', pinyin: 'zhǔnbèi', translation: 'preparer', category: 'work', difficulty: 'medium', hsk: 2, tonePattern: [3, 4] },
  { id: 'hsk2-think-v', hanzi: '觉得', pinyin: 'juéde', translation: 'penser, trouver que', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [2, 5] },
  { id: 'hsk2-arrive-place', hanzi: '到家', pinyin: 'dào jiā', translation: 'arriver chez soi', category: 'family', difficulty: 'easy', hsk: 2, tonePattern: [4, 1] },
  { id: 'hsk2-laugh', hanzi: '笑', pinyin: 'xiào', translation: 'rire, sourire', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [4] },
  { id: 'hsk2-cry', hanzi: '哭', pinyin: 'kū', translation: 'pleurer', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [1], similarTo: ['hsk2-laugh'] },
  { id: 'hsk2-help-others', hanzi: '帮助', pinyin: 'bāngzhù', translation: 'aider', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [1, 4] },
  { id: 'hsk2-answer', hanzi: '回答', pinyin: 'huídá', translation: 'repondre', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [2, 2] },
  { id: 'hsk2-ask', hanzi: '问', pinyin: 'wèn', translation: 'demander', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [4] },
  { id: 'hsk2-let', hanzi: '让', pinyin: 'ràng', translation: 'laisser, faire faire', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [4] },
  { id: 'hsk2-must', hanzi: '应该', pinyin: 'yīnggāi', translation: 'devoir, falloir', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [1, 1] },
  { id: 'hsk2-can-allow', hanzi: '可以', pinyin: 'kěyǐ', translation: 'pouvoir (permission)', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [3, 3] },

  // Temps additionnels
  { id: 'hsk2-already', hanzi: '已经', pinyin: 'yǐjīng', translation: 'deja', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [3, 1] },
  { id: 'hsk2-just', hanzi: '刚才', pinyin: 'gāngcái', translation: 'a l\'instant', category: 'time', difficulty: 'medium', hsk: 2, tonePattern: [1, 2] },
  { id: 'hsk2-everyday', hanzi: '每天', pinyin: 'měi tiān', translation: 'chaque jour', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [3, 1] },
  { id: 'hsk2-this-year', hanzi: '今年', pinyin: 'jīnnián', translation: 'cette annee', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [1, 2] },
  { id: 'hsk2-next-year', hanzi: '明年', pinyin: 'míngnián', translation: 'l\'annee prochaine', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [2, 2] },
  { id: 'hsk2-last-year', hanzi: '去年', pinyin: 'qùnián', translation: 'l\'an dernier', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [4, 2] },
  { id: 'hsk2-january', hanzi: '一月', pinyin: 'yī yuè', translation: 'janvier', category: 'time', difficulty: 'easy', hsk: 2, tonePattern: [1, 4] },

  // Nourriture / boissons supplementaires
  { id: 'hsk2-rice-pack', hanzi: '盒饭', pinyin: 'héfàn', translation: 'repas en boite', category: 'food', difficulty: 'medium', hsk: 2, tonePattern: [2, 4] },
  { id: 'hsk2-tea-2', hanzi: '茶水', pinyin: 'cháshuǐ', translation: 'eau infusee', category: 'drink', difficulty: 'easy', hsk: 2, tonePattern: [2, 3] },
  { id: 'hsk2-beer', hanzi: '啤酒', pinyin: 'píjiǔ', translation: 'biere', category: 'drink', difficulty: 'easy', hsk: 2, tonePattern: [2, 3] },
  { id: 'hsk2-juice', hanzi: '果汁', pinyin: 'guǒzhī', translation: 'jus de fruit', category: 'drink', difficulty: 'easy', hsk: 2, tonePattern: [3, 1] },
  { id: 'hsk2-vegetable', hanzi: '蔬菜', pinyin: 'shūcài', translation: 'legume', category: 'food', difficulty: 'medium', hsk: 2, tonePattern: [1, 4] },

  // Vie quotidienne / lieux
  { id: 'hsk2-park', hanzi: '公园', pinyin: 'gōngyuán', translation: 'parc', category: 'lifestyle', difficulty: 'easy', hsk: 2, tonePattern: [1, 2] },
  { id: 'hsk2-airport-2', hanzi: '机场', pinyin: 'jīchǎng', translation: 'aeroport', category: 'transport', difficulty: 'easy', hsk: 2, tonePattern: [1, 3] },
  { id: 'hsk2-train-station', hanzi: '火车站', pinyin: 'huǒchēzhàn', translation: 'gare ferroviaire', category: 'transport', difficulty: 'easy', hsk: 2, tonePattern: [3, 1, 4] },
  { id: 'hsk2-supermarket', hanzi: '超市', pinyin: 'chāoshì', translation: 'supermarche', category: 'shopping', difficulty: 'easy', hsk: 2, tonePattern: [1, 4] },
  { id: 'hsk2-classroom', hanzi: '教室', pinyin: 'jiàoshì', translation: 'salle de classe', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [4, 4] },
  { id: 'hsk2-library', hanzi: '图书馆', pinyin: 'túshūguǎn', translation: 'bibliotheque', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [2, 1, 3] },

  // Adverbes / conjonctions
  { id: 'hsk2-still', hanzi: '还', pinyin: 'hái', translation: 'encore, toujours', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [2] },
  { id: 'hsk2-also', hanzi: '也', pinyin: 'yě', translation: 'aussi', category: 'social', difficulty: 'starter', hsk: 2, tonePattern: [3] },
  { id: 'hsk2-very-much', hanzi: '非常', pinyin: 'fēicháng', translation: 'tres, extremement', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [1, 2] },
  { id: 'hsk2-real', hanzi: '真', pinyin: 'zhēn', translation: 'vraiment', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [1] },
  { id: 'hsk2-bit', hanzi: '一点儿', pinyin: 'yìdiǎnr', translation: 'un peu', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [4, 3] },
  { id: 'hsk2-because', hanzi: '因为', pinyin: 'yīnwèi', translation: 'parce que', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [1, 4] },
  { id: 'hsk2-so', hanzi: '所以', pinyin: 'suǒyǐ', translation: 'donc', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [3, 3] },
  { id: 'hsk2-but', hanzi: '但是', pinyin: 'dànshì', translation: 'mais', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [4, 4] },

  // Personnes / titres
  { id: 'hsk2-mr', hanzi: '先生', pinyin: 'xiānsheng', translation: 'monsieur', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [1, 5] },
  { id: 'hsk2-ms', hanzi: '小姐', pinyin: 'xiǎojie', translation: 'mademoiselle', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [3, 5] },
  { id: 'hsk2-friend-best', hanzi: '好朋友', pinyin: 'hǎo péngyǒu', translation: 'bon ami', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [3, 2, 5] },
  { id: 'hsk2-colleague', hanzi: '同事', pinyin: 'tóngshì', translation: 'collegue', category: 'work', difficulty: 'easy', hsk: 2, tonePattern: [2, 4] },

  // Objets supplementaires
  { id: 'hsk2-keyboard', hanzi: '键盘', pinyin: 'jiànpán', translation: 'clavier', category: 'lifestyle', difficulty: 'medium', hsk: 2, tonePattern: [4, 2] },
  { id: 'hsk2-bag', hanzi: '包', pinyin: 'bāo', translation: 'sac', category: 'shopping', difficulty: 'easy', hsk: 2, tonePattern: [1] },
  { id: 'hsk2-glasses', hanzi: '眼镜', pinyin: 'yǎnjìng', translation: 'lunettes', category: 'shopping', difficulty: 'medium', hsk: 2, tonePattern: [3, 4] },
  { id: 'hsk2-key-h', hanzi: '钥匙', pinyin: 'yàoshi', translation: 'cle', category: 'hotel', difficulty: 'medium', hsk: 2, tonePattern: [4, 5] },

  // Sentiments / etats
  { id: 'hsk2-feel-bad', hanzi: '不舒服', pinyin: 'bù shūfu', translation: 'pas en forme', category: 'medical', difficulty: 'medium', hsk: 2, tonePattern: [4, 1, 5] },
  { id: 'hsk2-hungry', hanzi: '饿', pinyin: 'è', translation: 'avoir faim', category: 'food', difficulty: 'easy', hsk: 2, tonePattern: [4] },
  { id: 'hsk2-thirsty', hanzi: '渴', pinyin: 'kě', translation: 'avoir soif', category: 'drink', difficulty: 'easy', hsk: 2, tonePattern: [3] },
  { id: 'hsk2-sleep-tired', hanzi: '困', pinyin: 'kùn', translation: 'somnolent', category: 'medical', difficulty: 'medium', hsk: 2, tonePattern: [4] },

  // Questions HSK2
  { id: 'hsk2-where-formal', hanzi: '哪里', pinyin: 'nǎli', translation: 'ou (formel)', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [3, 5] },
  { id: 'hsk2-why', hanzi: '为什么', pinyin: 'wèi shénme', translation: 'pourquoi', category: 'social', difficulty: 'easy', hsk: 2, tonePattern: [4, 2, 5] },
  { id: 'hsk2-how-with', hanzi: '怎样', pinyin: 'zěnyàng', translation: 'comment, de quelle facon', category: 'social', difficulty: 'medium', hsk: 2, tonePattern: [3, 4] },
];

export const HSK2_BY_ID: Record<string, Word> = Object.fromEntries(
  HSK2_WORDS.map((w) => [w.id, w]),
);
