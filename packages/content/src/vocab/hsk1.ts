import type { Word } from '../types';

/**
 * Pack HSK 1 — vocabulaire de base aligné sur la liste officielle HSK 1.
 *
 * Ce pack regroupe les mots HSK 1 qui ne s'inscrivent pas naturellement
 * dans un pack thématique voyage (greetings, restaurant, etc.).
 * On y trouve : pronoms étendus, démonstratifs, questions, particules,
 * temps, verbes courants, adjectifs, famille, lieux, objets, particules.
 *
 * Total HSK 1 dans l'app = mots ici + mots tagués `hsk: 1` dans les packs voyage.
 */
export const HSK1_WORDS: Word[] = [
  // Pronoms étendus
  { id: 'hsk1-we', hanzi: '我们', pinyin: 'wǒmen', translation: 'nous', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [3, 5] },
  { id: 'hsk1-youpl', hanzi: '你们', pinyin: 'nǐmen', translation: 'vous (pluriel)', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [3, 5] },
  { id: 'hsk1-they', hanzi: '他们', pinyin: 'tāmen', translation: 'ils', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [1, 5] },

  // Démonstratifs
  { id: 'hsk1-this', hanzi: '这', pinyin: 'zhè', translation: 'ceci', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-that', hanzi: '那', pinyin: 'nà', translation: 'cela', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [4], similarTo: ['hsk1-this'] },
  { id: 'hsk1-herecasual', hanzi: '这儿', pinyin: 'zhèr', translation: 'ici (oral)', category: 'directions', difficulty: 'easy', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-therecasual', hanzi: '那儿', pinyin: 'nàr', translation: 'là (oral)', category: 'directions', difficulty: 'easy', hsk: 1, tonePattern: [4] },

  // Questions
  { id: 'hsk1-what', hanzi: '什么', pinyin: 'shénme', translation: 'quoi, quel', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [2, 5] },
  { id: 'hsk1-which', hanzi: '哪', pinyin: 'nǎ', translation: 'quel, lequel', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-where', hanzi: '哪儿', pinyin: 'nǎr', translation: 'où (oral)', category: 'directions', difficulty: 'easy', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-who', hanzi: '谁', pinyin: 'shéi', translation: 'qui', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2] },
  { id: 'hsk1-how', hanzi: '怎么', pinyin: 'zěnme', translation: 'comment', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3, 5] },
  { id: 'hsk1-howabout', hanzi: '怎么样', pinyin: 'zěnmeyàng', translation: 'comment ça va ? / ça donne quoi ?', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3, 5, 4] },
  { id: 'hsk1-howmany', hanzi: '几', pinyin: 'jǐ', translation: 'combien (petit nombre)', category: 'numbers', difficulty: 'easy', hsk: 1, tonePattern: [3] },

  // Nombres supplémentaires
  { id: 'hsk1-zero', hanzi: '零', pinyin: 'líng', translation: 'zéro', category: 'numbers', difficulty: 'easy', hsk: 1, tonePattern: [2] },
  { id: 'hsk1-hundred', hanzi: '百', pinyin: 'bǎi', translation: 'cent', category: 'numbers', difficulty: 'easy', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-thousand', hanzi: '千', pinyin: 'qiān', translation: 'mille', category: 'numbers', difficulty: 'easy', hsk: 1, tonePattern: [1] },

  // Mesures (classificateurs)
  { id: 'hsk1-ge', hanzi: '个', pinyin: 'ge', translation: 'classificateur général', category: 'numbers', difficulty: 'starter', hsk: 1, tonePattern: [5] },
  { id: 'hsk1-sui', hanzi: '岁', pinyin: 'suì', translation: 'an (âge)', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-ben', hanzi: '本', pinyin: 'běn', translation: 'classificateur (livre)', category: 'numbers', difficulty: 'easy', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-xie', hanzi: '些', pinyin: 'xiē', translation: 'quelques', category: 'numbers', difficulty: 'easy', hsk: 1, tonePattern: [1] },

  // Temps
  { id: 'hsk1-today', hanzi: '今天', pinyin: 'jīntiān', translation: "aujourd'hui", category: 'time', difficulty: 'starter', hsk: 1, tonePattern: [1, 1] },
  { id: 'hsk1-tomorrow', hanzi: '明天', pinyin: 'míngtiān', translation: 'demain', category: 'time', difficulty: 'starter', hsk: 1, tonePattern: [2, 1] },
  { id: 'hsk1-yesterday', hanzi: '昨天', pinyin: 'zuótiān', translation: 'hier', category: 'time', difficulty: 'starter', hsk: 1, tonePattern: [2, 1] },
  { id: 'hsk1-morning', hanzi: '上午', pinyin: 'shàngwǔ', translation: 'matinée', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [4, 3] },
  { id: 'hsk1-noon', hanzi: '中午', pinyin: 'zhōngwǔ', translation: 'midi', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [1, 3] },
  { id: 'hsk1-afternoon', hanzi: '下午', pinyin: 'xiàwǔ', translation: 'après-midi', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [4, 3] },
  { id: 'hsk1-now', hanzi: '现在', pinyin: 'xiànzài', translation: 'maintenant', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [4, 4] },
  { id: 'hsk1-year', hanzi: '年', pinyin: 'nián', translation: 'année', category: 'time', difficulty: 'starter', hsk: 1, tonePattern: [2] },
  { id: 'hsk1-month', hanzi: '月', pinyin: 'yuè', translation: 'mois', category: 'time', difficulty: 'starter', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-day', hanzi: '日', pinyin: 'rì', translation: 'jour, soleil', category: 'time', difficulty: 'starter', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-week', hanzi: '星期', pinyin: 'xīngqī', translation: 'semaine', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [1, 1] },
  { id: 'hsk1-oclock', hanzi: '点', pinyin: 'diǎn', translation: 'heure (sur la pendule)', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-minute', hanzi: '分钟', pinyin: 'fēnzhōng', translation: 'minute', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [1, 1] },

  // Verbes essentiels
  { id: 'hsk1-have', hanzi: '有', pinyin: 'yǒu', translation: 'avoir', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-at', hanzi: '在', pinyin: 'zài', translation: 'être à, en train de', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-like', hanzi: '喜欢', pinyin: 'xǐhuan', translation: 'aimer (qqch)', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3, 5] },
  { id: 'hsk1-eat', hanzi: '吃', pinyin: 'chī', translation: 'manger', category: 'restaurant', difficulty: 'starter', hsk: 1, tonePattern: [1] },
  { id: 'hsk1-drink', hanzi: '喝', pinyin: 'hē', translation: 'boire', category: 'drink', difficulty: 'starter', hsk: 1, tonePattern: [1] },
  { id: 'hsk1-look', hanzi: '看', pinyin: 'kàn', translation: 'regarder', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-listen', hanzi: '听', pinyin: 'tīng', translation: 'écouter', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [1] },
  { id: 'hsk1-speak', hanzi: '说', pinyin: 'shuō', translation: 'parler', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [1] },
  { id: 'hsk1-write', hanzi: '写', pinyin: 'xiě', translation: 'écrire', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-read', hanzi: '读', pinyin: 'dú', translation: 'lire', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2] },
  { id: 'hsk1-study', hanzi: '学习', pinyin: 'xuéxí', translation: 'étudier', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2, 2] },
  { id: 'hsk1-work', hanzi: '工作', pinyin: 'gōngzuò', translation: 'travail / travailler', category: 'work', difficulty: 'easy', hsk: 1, tonePattern: [1, 4] },
  { id: 'hsk1-return', hanzi: '回', pinyin: 'huí', translation: 'revenir', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2] },
  { id: 'hsk1-live', hanzi: '住', pinyin: 'zhù', translation: 'habiter', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-think', hanzi: '想', pinyin: 'xiǎng', translation: 'penser, vouloir', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-can', hanzi: '能', pinyin: 'néng', translation: 'pouvoir (capacité)', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2] },
  { id: 'hsk1-canlearn', hanzi: '会', pinyin: 'huì', translation: 'savoir faire', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-becalled', hanzi: '叫', pinyin: 'jiào', translation: "s'appeler, appeler", category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-buy', hanzi: '买', pinyin: 'mǎi', translation: 'acheter', category: 'shopping', difficulty: 'starter', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-open', hanzi: '开', pinyin: 'kāi', translation: 'ouvrir', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [1] },

  // Adjectifs
  { id: 'hsk1-good', hanzi: '好', pinyin: 'hǎo', translation: 'bon, bien', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-big', hanzi: '大', pinyin: 'dà', translation: 'grand', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-small', hanzi: '小', pinyin: 'xiǎo', translation: 'petit', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [3], similarTo: ['hsk1-big'] },
  { id: 'hsk1-many', hanzi: '多', pinyin: 'duō', translation: 'beaucoup', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [1] },
  { id: 'hsk1-few', hanzi: '少', pinyin: 'shǎo', translation: 'peu', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [3], similarTo: ['hsk1-many'] },
  { id: 'hsk1-happy', hanzi: '高兴', pinyin: 'gāoxìng', translation: 'content, heureux', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [1, 4] },
  { id: 'hsk1-pretty', hanzi: '漂亮', pinyin: 'piàoliang', translation: 'joli, beau', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [4, 5] },

  // Famille
  { id: 'hsk1-mom', hanzi: '妈妈', pinyin: 'māma', translation: 'maman', category: 'family', difficulty: 'starter', hsk: 1, tonePattern: [1, 5] },
  { id: 'hsk1-dad', hanzi: '爸爸', pinyin: 'bàba', translation: 'papa', category: 'family', difficulty: 'starter', hsk: 1, tonePattern: [4, 5] },
  { id: 'hsk1-son', hanzi: '儿子', pinyin: 'érzi', translation: 'fils', category: 'family', difficulty: 'easy', hsk: 1, tonePattern: [2, 5] },
  { id: 'hsk1-daughter', hanzi: '女儿', pinyin: 'nǚ\'ér', translation: 'fille (descendante)', category: 'family', difficulty: 'easy', hsk: 1, tonePattern: [3, 2] },
  { id: 'hsk1-friend', hanzi: '朋友', pinyin: 'péngyou', translation: 'ami', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2, 5] },
  { id: 'hsk1-mister', hanzi: '先生', pinyin: 'xiānsheng', translation: 'monsieur', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [1, 5] },
  { id: 'hsk1-miss', hanzi: '小姐', pinyin: 'xiǎojie', translation: 'mademoiselle (formel)', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3, 5] },

  // Personnes et rôles
  { id: 'hsk1-person', hanzi: '人', pinyin: 'rén', translation: 'personne', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [2] },
  { id: 'hsk1-man', hanzi: '男', pinyin: 'nán', translation: 'homme (genre)', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2] },
  { id: 'hsk1-woman', hanzi: '女', pinyin: 'nǚ', translation: 'femme (genre)', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3], similarTo: ['hsk1-man'] },
  { id: 'hsk1-teacher', hanzi: '老师', pinyin: 'lǎoshī', translation: 'professeur', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3, 1] },
  { id: 'hsk1-student', hanzi: '学生', pinyin: 'xuésheng', translation: 'élève', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2, 5] },
  { id: 'hsk1-chinese-person', hanzi: '中国人', pinyin: 'Zhōngguó rén', translation: 'Chinois (personne)', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [1, 2, 2] },
  { id: 'hsk1-name-noun', hanzi: '名字', pinyin: 'míngzi', translation: 'prénom', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2, 5] },

  // Lieux
  { id: 'hsk1-china', hanzi: '中国', pinyin: 'Zhōngguó', translation: 'Chine', category: 'culture', difficulty: 'easy', hsk: 1, tonePattern: [1, 2] },
  { id: 'hsk1-beijing', hanzi: '北京', pinyin: 'Běijīng', translation: 'Pékin', category: 'culture', difficulty: 'easy', hsk: 1, tonePattern: [3, 1] },
  { id: 'hsk1-home', hanzi: '家', pinyin: 'jiā', translation: 'maison, famille', category: 'family', difficulty: 'starter', hsk: 1, tonePattern: [1] },
  { id: 'hsk1-school', hanzi: '学校', pinyin: 'xuéxiào', translation: 'école', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2, 4] },
  { id: 'hsk1-shop', hanzi: '商店', pinyin: 'shāngdiàn', translation: 'magasin', category: 'shopping', difficulty: 'easy', hsk: 1, tonePattern: [1, 4] },
  { id: 'hsk1-restaurant', hanzi: '饭馆', pinyin: 'fànguǎn', translation: 'restaurant', category: 'restaurant', difficulty: 'easy', hsk: 1, tonePattern: [4, 3] },

  // Objets quotidiens
  { id: 'hsk1-char', hanzi: '字', pinyin: 'zì', translation: 'caractère, lettre', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-book', hanzi: '书', pinyin: 'shū', translation: 'livre', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [1] },
  { id: 'hsk1-table', hanzi: '桌子', pinyin: 'zhuōzi', translation: 'table', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [1, 5] },
  { id: 'hsk1-chair', hanzi: '椅子', pinyin: 'yǐzi', translation: 'chaise', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [3, 5] },
  { id: 'hsk1-computer', hanzi: '电脑', pinyin: 'diànnǎo', translation: 'ordinateur', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [4, 3] },
  { id: 'hsk1-tv', hanzi: '电视', pinyin: 'diànshì', translation: 'télévision', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [4, 4] },
  { id: 'hsk1-movie', hanzi: '电影', pinyin: 'diànyǐng', translation: 'film', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [4, 3] },
  { id: 'hsk1-phone', hanzi: '手机', pinyin: 'shǒujī', translation: 'téléphone portable', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [3, 1] },
  { id: 'hsk1-clothes', hanzi: '衣服', pinyin: 'yīfu', translation: 'vêtements', category: 'shopping', difficulty: 'easy', hsk: 1, tonePattern: [1, 5] },
  { id: 'hsk1-cup', hanzi: '杯子', pinyin: 'bēizi', translation: 'tasse', category: 'restaurant', difficulty: 'easy', hsk: 1, tonePattern: [1, 5] },

  // Nature / nourriture
  { id: 'hsk1-fruit', hanzi: '水果', pinyin: 'shuǐguǒ', translation: 'fruit', category: 'food', difficulty: 'easy', hsk: 1, tonePattern: [3, 3] },
  { id: 'hsk1-apple', hanzi: '苹果', pinyin: 'píngguǒ', translation: 'pomme', category: 'food', difficulty: 'easy', hsk: 1, tonePattern: [2, 3] },
  { id: 'hsk1-dish', hanzi: '菜', pinyin: 'cài', translation: 'plat, légume', category: 'food', difficulty: 'easy', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-dog', hanzi: '狗', pinyin: 'gǒu', translation: 'chien', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-cat', hanzi: '猫', pinyin: 'māo', translation: 'chat', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [1] },

  // Adverbes
  { id: 'hsk1-not', hanzi: '不', pinyin: 'bù', translation: 'ne… pas', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-noyet', hanzi: '没', pinyin: 'méi', translation: 'ne pas (avec 有)', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [2], similarTo: ['hsk1-not'] },
  { id: 'hsk1-very', hanzi: '很', pinyin: 'hěn', translation: 'très', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-too', hanzi: '太', pinyin: 'tài', translation: 'trop', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-all', hanzi: '都', pinyin: 'dōu', translation: 'tous, tout', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [1] },

  // Particules
  { id: 'hsk1-ma', hanzi: '吗', pinyin: 'ma', translation: 'particule interrogative', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [5] },
  { id: 'hsk1-ne', hanzi: '呢', pinyin: 'ne', translation: 'particule de suite (et toi ?)', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [5] },
  { id: 'hsk1-de', hanzi: '的', pinyin: 'de', translation: 'particule possessive', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [5] },
  { id: 'hsk1-le', hanzi: '了', pinyin: 'le', translation: 'particule de changement / passé', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [5] },

  // Conjonction
  { id: 'hsk1-and', hanzi: '和', pinyin: 'hé', translation: 'et (entre noms)', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [2] },

  // Positions
  { id: 'hsk1-up', hanzi: '上', pinyin: 'shàng', translation: 'sur, dessus', category: 'directions', difficulty: 'easy', hsk: 1, tonePattern: [4] },
  { id: 'hsk1-down', hanzi: '下', pinyin: 'xià', translation: 'sous, dessous', category: 'directions', difficulty: 'easy', hsk: 1, tonePattern: [4], similarTo: ['hsk1-up'] },
  { id: 'hsk1-front', hanzi: '前', pinyin: 'qián', translation: 'devant', category: 'directions', difficulty: 'easy', hsk: 1, tonePattern: [2] },
  { id: 'hsk1-back', hanzi: '后', pinyin: 'hòu', translation: 'derrière', category: 'directions', difficulty: 'easy', hsk: 1, tonePattern: [4], similarTo: ['hsk1-front'] },
  { id: 'hsk1-inside', hanzi: '里', pinyin: 'lǐ', translation: 'dedans', category: 'directions', difficulty: 'easy', hsk: 1, tonePattern: [3] },

  // Verbes additionnels HSK1
  { id: 'hsk1-rain', hanzi: '下雨', pinyin: 'xià yǔ', translation: 'pleuvoir', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [4, 3] },
  { id: 'hsk1-watch-movie', hanzi: '看电影', pinyin: 'kàn diànyǐng', translation: 'regarder un film', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [4, 4, 3] },
  { id: 'hsk1-speak-chinese', hanzi: '说汉语', pinyin: 'shuō Hànyǔ', translation: 'parler chinois', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [1, 4, 3] },
  { id: 'hsk1-write-char', hanzi: '写字', pinyin: 'xiě zì', translation: 'ecrire des caracteres', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3, 4] },
  { id: 'hsk1-listen', hanzi: '听', pinyin: 'tīng', translation: 'ecouter', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [1] },
  { id: 'hsk1-call', hanzi: '打', pinyin: 'dǎ', translation: 'frapper, faire (un appel)', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [3] },

  // Temps additionnels HSK1
  { id: 'hsk1-time-q', hanzi: '什么时候', pinyin: 'shénme shíhou', translation: 'quand ?', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [2, 5, 2, 5] },
  { id: 'hsk1-oclock-2', hanzi: '两点', pinyin: 'liǎng diǎn', translation: 'deux heures', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [3, 3] },
  { id: 'hsk1-quarter', hanzi: '一刻', pinyin: 'yí kè', translation: 'un quart', category: 'time', difficulty: 'medium', hsk: 1, tonePattern: [2, 4] },
  { id: 'hsk1-half-hour', hanzi: '半', pinyin: 'bàn', translation: 'demi', category: 'time', difficulty: 'easy', hsk: 1, tonePattern: [4] },

  // Adjectifs supplementaires HSK1
  { id: 'hsk1-cold', hanzi: '冷', pinyin: 'lěng', translation: 'froid', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [3] },
  { id: 'hsk1-hot', hanzi: '热', pinyin: 'rè', translation: 'chaud', category: 'lifestyle', difficulty: 'easy', hsk: 1, tonePattern: [4], similarTo: ['hsk1-cold'] },

  // Mesures complementaires
  { id: 'hsk1-cup-meas', hanzi: '杯', pinyin: 'bēi', translation: 'classificateur (boisson)', category: 'restaurant', difficulty: 'easy', hsk: 1, tonePattern: [1] },
  { id: 'hsk1-yuan-meas', hanzi: '块', pinyin: 'kuài', translation: 'classificateur (yuan oral)', category: 'payment', difficulty: 'easy', hsk: 1, tonePattern: [4] },

  // Lieux supplementaires
  { id: 'hsk1-bookshop', hanzi: '书店', pinyin: 'shūdiàn', translation: 'librairie', category: 'shopping', difficulty: 'easy', hsk: 1, tonePattern: [1, 4] },
  { id: 'hsk1-bank', hanzi: '银行', pinyin: 'yínháng', translation: 'banque', category: 'payment', difficulty: 'easy', hsk: 1, tonePattern: [2, 2] },
  { id: 'hsk1-toilet-room', hanzi: '洗手间', pinyin: 'xǐshǒujiān', translation: 'toilettes (formel)', category: 'directions', difficulty: 'easy', hsk: 1, tonePattern: [3, 3, 1] },

  // Phrases types HSK1
  { id: 'hsk1-thanks-you', hanzi: '谢谢你', pinyin: 'xièxie nǐ', translation: 'merci a toi', category: 'social', difficulty: 'starter', hsk: 1, tonePattern: [4, 5, 3] },
  { id: 'hsk1-no-need', hanzi: '不用', pinyin: 'bú yòng', translation: 'pas besoin', category: 'social', difficulty: 'easy', hsk: 1, tonePattern: [2, 4] },
];

export const HSK1_BY_ID: Record<string, Word> = Object.fromEntries(
  HSK1_WORDS.map((w) => [w.id, w]),
);
