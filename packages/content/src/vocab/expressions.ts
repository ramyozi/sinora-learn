import type { Word } from '../types';

/**
 * Expressions natives utiles au voyageur.
 *
 * Tournures courtes, naturelles, frequemment entendues a l'oral.
 * Pas du francais traduit mot a mot : du chinois "comme on dit".
 */
export const EXPRESSIONS_WORDS: Word[] = [
  // Approbation / reaction
  { id: 'ex-cool', hanzi: '太棒了', pinyin: 'tài bàng le', translation: 'genial !', category: 'social', difficulty: 'easy', tonePattern: [4, 4, 5] },
  { id: 'ex-no-way', hanzi: '不可能', pinyin: 'bù kěnéng', translation: 'impossible', category: 'social', difficulty: 'easy', tonePattern: [4, 3, 2] },
  { id: 'ex-i-see', hanzi: '原来如此', pinyin: 'yuánlái rúcǐ', translation: 'ah, je vois', category: 'social', difficulty: 'medium', tonePattern: [2, 2, 2, 3] },
  { id: 'ex-really-q', hanzi: '真的吗', pinyin: 'zhēn de ma', translation: 'vraiment ?', category: 'social', difficulty: 'easy', tonePattern: [1, 5, 5] },
  { id: 'ex-of-course', hanzi: '当然', pinyin: 'dāngrán', translation: 'bien sur', category: 'social', difficulty: 'easy', tonePattern: [1, 2] },

  // Negociation / hesitation
  { id: 'ex-let-me-see', hanzi: '让我看看', pinyin: 'ràng wǒ kànkan', translation: 'fais voir', category: 'social', difficulty: 'medium', tonePattern: [4, 3, 4, 5] },
  { id: 'ex-wait', hanzi: '等一下', pinyin: 'děng yíxià', translation: 'un instant', category: 'social', difficulty: 'easy', tonePattern: [3, 2, 4] },
  { id: 'ex-think-about', hanzi: '让我想想', pinyin: 'ràng wǒ xiǎngxiǎng', translation: 'laisse-moi reflechir', category: 'social', difficulty: 'medium', tonePattern: [4, 3, 3, 5] },

  // Politesse augmentee
  { id: 'ex-trouble-you', hanzi: '麻烦你', pinyin: 'máfan nǐ', translation: 'desole de te deranger', category: 'social', difficulty: 'easy', tonePattern: [2, 5, 3] },
  { id: 'ex-no-trouble', hanzi: '不麻烦', pinyin: 'bù máfan', translation: 'pas de probleme', category: 'social', difficulty: 'easy', tonePattern: [4, 2, 5] },
  { id: 'ex-please-help', hanzi: '请帮我', pinyin: 'qǐng bāng wǒ', translation: 'aide-moi s\'il te plait', category: 'social', difficulty: 'easy', tonePattern: [3, 1, 3] },
  { id: 'ex-thanks-much-2', hanzi: '太感谢了', pinyin: 'tài gǎnxiè le', translation: 'merci infiniment', category: 'social', difficulty: 'easy', tonePattern: [4, 3, 4, 5] },

  // Voyage / quotidien
  { id: 'ex-im-french', hanzi: '我是法国人', pinyin: 'wǒ shì Fǎguó rén', translation: 'je suis francais', category: 'social', difficulty: 'easy', tonePattern: [3, 4, 3, 2, 2] },
  { id: 'ex-not-understand', hanzi: '我不明白', pinyin: 'wǒ bù míngbai', translation: 'je ne comprends pas', category: 'social', difficulty: 'easy', tonePattern: [3, 4, 2, 5] },
  { id: 'ex-speak-slow', hanzi: '请说慢一点', pinyin: 'qǐng shuō màn yìdiǎn', translation: 'parle plus lentement svp', category: 'social', difficulty: 'medium', tonePattern: [3, 1, 4, 4, 3] },
  { id: 'ex-repeat-q', hanzi: '再说一遍', pinyin: 'zài shuō yí biàn', translation: 'repete', category: 'social', difficulty: 'medium', tonePattern: [4, 1, 2, 4] },
  { id: 'ex-write-it', hanzi: '写下来', pinyin: 'xiě xiàlai', translation: 'ecris-le', category: 'social', difficulty: 'medium', tonePattern: [3, 4, 5] },

  // Sentiments / etats
  { id: 'ex-tired-very', hanzi: '太累了', pinyin: 'tài lèi le', translation: 'trop fatigue', category: 'social', difficulty: 'easy', tonePattern: [4, 4, 5] },
  { id: 'ex-so-hot', hanzi: '太热了', pinyin: 'tài rè le', translation: 'qu\'il fait chaud', category: 'lifestyle', difficulty: 'easy', tonePattern: [4, 4, 5] },
  { id: 'ex-so-cold', hanzi: '太冷了', pinyin: 'tài lěng le', translation: 'qu\'il fait froid', category: 'lifestyle', difficulty: 'easy', tonePattern: [4, 3, 5] },
  { id: 'ex-im-hungry', hanzi: '我饿了', pinyin: 'wǒ è le', translation: 'j\'ai faim', category: 'food', difficulty: 'easy', tonePattern: [3, 4, 5] },
  { id: 'ex-im-thirsty', hanzi: '我渴了', pinyin: 'wǒ kě le', translation: 'j\'ai soif', category: 'drink', difficulty: 'easy', tonePattern: [3, 3, 5] },

  // Phrases voyageur
  { id: 'ex-can-pay-here', hanzi: '这里可以付吗', pinyin: 'zhèlǐ kěyǐ fù ma', translation: 'on peut payer ici ?', category: 'payment', difficulty: 'medium', tonePattern: [4, 3, 3, 3, 4, 5] },
  { id: 'ex-can-take-pic', hanzi: '可以拍照吗', pinyin: 'kěyǐ pāizhào ma', translation: 'je peux prendre une photo ?', category: 'social', difficulty: 'medium', tonePattern: [3, 3, 1, 4, 5] },
  { id: 'ex-where-toilet', hanzi: '洗手间在哪', pinyin: 'xǐshǒujiān zài nǎ', translation: 'ou sont les toilettes', category: 'directions', difficulty: 'medium', tonePattern: [3, 3, 1, 4, 3] },
  { id: 'ex-can-i-try', hanzi: '我可以试一下吗', pinyin: 'wǒ kěyǐ shì yíxià ma', translation: 'je peux essayer ?', category: 'shopping', difficulty: 'medium', tonePattern: [3, 3, 3, 4, 2, 4, 5] },
  { id: 'ex-its-too-expensive', hanzi: '有点儿贵', pinyin: 'yǒu diǎnr guì', translation: 'un peu cher', category: 'payment', difficulty: 'medium', tonePattern: [3, 3, 4] },
  { id: 'ex-could-discount', hanzi: '能便宜点吗', pinyin: 'néng piányi diǎn ma', translation: 'tu peux baisser un peu ?', category: 'negotiation', difficulty: 'medium', tonePattern: [2, 2, 5, 3, 5] },

  // Internet / numerique
  { id: 'ex-wifi-here', hanzi: '这里有 Wi-Fi 吗', pinyin: 'zhèlǐ yǒu Wi-Fi ma', translation: 'y\'a du wifi ici ?', category: 'internet', difficulty: 'easy', tonePattern: [4, 3, 3, 5] },
  { id: 'ex-wifi-password', hanzi: 'Wi-Fi 密码是什么', pinyin: 'Wi-Fi mìmǎ shì shénme', translation: 'c\'est quoi le mdp wifi ?', category: 'internet', difficulty: 'medium', tonePattern: [4, 3, 4, 2, 5] },
  { id: 'ex-add-wechat', hanzi: '加个微信吧', pinyin: 'jiā gè wēixìn ba', translation: 'on s\'ajoute sur WeChat', category: 'internet', difficulty: 'medium', tonePattern: [1, 5, 1, 4, 5] },

  // Social moderne
  { id: 'ex-no-prob', hanzi: '没事', pinyin: 'méi shì', translation: 'pas de souci', category: 'social', difficulty: 'easy', tonePattern: [2, 4] },
  { id: 'ex-fine', hanzi: '行', pinyin: 'xíng', translation: 'ok ca marche', category: 'social', difficulty: 'easy', tonePattern: [2] },
  { id: 'ex-not-bad', hanzi: '还可以', pinyin: 'hái kěyǐ', translation: 'pas mal', category: 'social', difficulty: 'easy', tonePattern: [2, 3, 3] },
  { id: 'ex-not-sure', hanzi: '我不太清楚', pinyin: 'wǒ bú tài qīngchu', translation: 'je sais pas trop', category: 'social', difficulty: 'medium', tonePattern: [3, 2, 4, 1, 5] },

  // Marche / shopping
  { id: 'ex-this-one', hanzi: '我要这个', pinyin: 'wǒ yào zhège', translation: 'je veux celui-ci', category: 'shopping', difficulty: 'easy', tonePattern: [3, 4, 4, 5] },
  { id: 'ex-thats-it', hanzi: '就这样', pinyin: 'jiù zhèyàng', translation: 'c\'est tout', category: 'shopping', difficulty: 'easy', tonePattern: [4, 4, 4] },
  { id: 'ex-something-else', hanzi: '还要别的吗', pinyin: 'hái yào biéde ma', translation: 'autre chose ?', category: 'shopping', difficulty: 'medium', tonePattern: [2, 4, 2, 5, 5] },

  // Restaurant
  { id: 'ex-take-away', hanzi: '打包带走', pinyin: 'dǎbāo dài zǒu', translation: 'a emporter', category: 'restaurant', difficulty: 'medium', tonePattern: [3, 1, 4, 3] },
  { id: 'ex-eat-here', hanzi: '在这里吃', pinyin: 'zài zhèlǐ chī', translation: 'manger sur place', category: 'restaurant', difficulty: 'easy', tonePattern: [4, 4, 3, 1] },
  { id: 'ex-spicy-ok', hanzi: '能吃辣', pinyin: 'néng chī là', translation: 'je supporte le piquant', category: 'restaurant', difficulty: 'medium', tonePattern: [2, 1, 4] },

  // Goodbye varieties
  { id: 'ex-see-tomorrow', hanzi: '明天见', pinyin: 'míngtiān jiàn', translation: 'a demain', category: 'social', difficulty: 'easy', tonePattern: [2, 1, 4] },
  { id: 'ex-take-care', hanzi: '保重', pinyin: 'bǎozhòng', translation: 'prends soin de toi', category: 'social', difficulty: 'medium', tonePattern: [3, 4] },
  { id: 'ex-good-night', hanzi: '晚安', pinyin: 'wǎn\'ān', translation: 'bonne nuit', category: 'social', difficulty: 'easy', tonePattern: [3, 1] },
];

export const EXPRESSIONS_BY_ID: Record<string, Word> = Object.fromEntries(
  EXPRESSIONS_WORDS.map((w) => [w.id, w]),
);
