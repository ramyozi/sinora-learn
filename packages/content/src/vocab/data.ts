import type { Word } from '../types';

/**
 * Dataset de survie voyage : V1.
 *
 * ~50 mots/phrases essentiels pour un premier séjour.
 * Couverture : politesse, transport, restaurant, hôtel, paiement, urgence, chiffres.
 *
 * Les caractères suivent la simplification continentale (普通话, mainland).
 */
export const SEED_WORDS: Word[] = [
  // Greetings & politeness
  { id: 'g-hello', hanzi: '你好', pinyin: 'nǐ hǎo', translation: 'bonjour', category: 'greetings', difficulty: 'starter', example: { hanzi: '你好！', pinyin: 'nǐ hǎo!', translation: 'bonjour !' } },
  { id: 'g-thanks', hanzi: '谢谢', pinyin: 'xièxie', translation: 'merci', category: 'greetings', difficulty: 'starter' },
  { id: 'g-sorry', hanzi: '对不起', pinyin: 'duìbuqǐ', translation: 'pardon, désolé', category: 'greetings', difficulty: 'starter' },
  { id: 'g-noworries', hanzi: '没关系', pinyin: 'méi guānxi', translation: 'pas de souci', category: 'greetings', difficulty: 'easy' },
  { id: 'g-please', hanzi: '请', pinyin: 'qǐng', translation: 's\'il vous plaît / je vous en prie', category: 'greetings', difficulty: 'starter' },
  { id: 'g-bye', hanzi: '再见', pinyin: 'zàijiàn', translation: 'au revoir', category: 'greetings', difficulty: 'starter' },
  { id: 'g-yes', hanzi: '是', pinyin: 'shì', translation: 'oui (être)', category: 'greetings', difficulty: 'starter' },
  { id: 'g-no', hanzi: '不是', pinyin: 'bú shì', translation: 'non (ne pas être)', category: 'greetings', difficulty: 'starter' },
  { id: 'g-name', hanzi: '我叫', pinyin: 'wǒ jiào', translation: 'je m\'appelle', category: 'greetings', difficulty: 'easy', example: { hanzi: '我叫马克。', pinyin: 'wǒ jiào Mǎkè.', translation: 'je m\'appelle Marc.' } },

  // Restaurant
  { id: 'r-menu', hanzi: '菜单', pinyin: 'càidān', translation: 'menu', category: 'restaurant', difficulty: 'easy' },
  { id: 'r-water', hanzi: '水', pinyin: 'shuǐ', translation: 'eau', category: 'restaurant', difficulty: 'starter' },
  { id: 'r-tea', hanzi: '茶', pinyin: 'chá', translation: 'thé', category: 'restaurant', difficulty: 'starter' },
  { id: 'r-rice', hanzi: '米饭', pinyin: 'mǐfàn', translation: 'riz', category: 'restaurant', difficulty: 'easy' },
  { id: 'r-noodles', hanzi: '面条', pinyin: 'miàntiáo', translation: 'nouilles', category: 'restaurant', difficulty: 'easy' },
  { id: 'r-spicy', hanzi: '辣', pinyin: 'là', translation: 'épicé', category: 'restaurant', difficulty: 'easy' },
  { id: 'r-notspicy', hanzi: '不要辣', pinyin: 'bú yào là', translation: 'pas épicé', category: 'restaurant', difficulty: 'easy', example: { hanzi: '请不要辣。', pinyin: 'qǐng bú yào là.', translation: 'sans piquant, s\'il vous plaît.' } },
  { id: 'r-bill', hanzi: '买单', pinyin: 'mǎidān', translation: 'l\'addition', category: 'restaurant', difficulty: 'easy' },
  { id: 'r-delicious', hanzi: '好吃', pinyin: 'hǎochī', translation: 'délicieux', category: 'restaurant', difficulty: 'starter' },
  { id: 'r-iwant', hanzi: '我要', pinyin: 'wǒ yào', translation: 'je voudrais', category: 'restaurant', difficulty: 'starter', example: { hanzi: '我要一个茶。', pinyin: 'wǒ yào yí ge chá.', translation: 'je voudrais un thé.' } },

  // Transport
  { id: 't-taxi', hanzi: '出租车', pinyin: 'chūzūchē', translation: 'taxi', category: 'transport', difficulty: 'easy' },
  { id: 't-metro', hanzi: '地铁', pinyin: 'dìtiě', translation: 'métro', category: 'transport', difficulty: 'easy' },
  { id: 't-train', hanzi: '火车', pinyin: 'huǒchē', translation: 'train', category: 'transport', difficulty: 'easy' },
  { id: 't-station', hanzi: '车站', pinyin: 'chēzhàn', translation: 'gare, station', category: 'transport', difficulty: 'easy' },
  { id: 't-airport', hanzi: '机场', pinyin: 'jīchǎng', translation: 'aéroport', category: 'transport', difficulty: 'easy' },
  { id: 't-ticket', hanzi: '票', pinyin: 'piào', translation: 'billet', category: 'transport', difficulty: 'starter' },
  { id: 't-goto', hanzi: '去', pinyin: 'qù', translation: 'aller à', category: 'transport', difficulty: 'starter', example: { hanzi: '我去北京。', pinyin: 'wǒ qù Běijīng.', translation: 'je vais à Pékin.' } },
  { id: 't-here', hanzi: '这里', pinyin: 'zhèlǐ', translation: 'ici', category: 'transport', difficulty: 'easy' },
  { id: 't-stop', hanzi: '停', pinyin: 'tíng', translation: 's\'arrêter', category: 'transport', difficulty: 'easy' },

  // Hotel
  { id: 'h-hotel', hanzi: '酒店', pinyin: 'jiǔdiàn', translation: 'hôtel', category: 'hotel', difficulty: 'easy' },
  { id: 'h-room', hanzi: '房间', pinyin: 'fángjiān', translation: 'chambre', category: 'hotel', difficulty: 'easy' },
  { id: 'h-key', hanzi: '钥匙', pinyin: 'yàoshi', translation: 'clé', category: 'hotel', difficulty: 'medium' },
  { id: 'h-wifi', hanzi: '密码', pinyin: 'mìmǎ', translation: 'mot de passe', category: 'hotel', difficulty: 'medium' },

  // Payment
  { id: 'p-howmuch', hanzi: '多少钱', pinyin: 'duōshao qián', translation: 'combien ?', category: 'payment', difficulty: 'easy' },
  { id: 'p-money', hanzi: '钱', pinyin: 'qián', translation: 'argent', category: 'payment', difficulty: 'starter' },
  { id: 'p-yuan', hanzi: '元', pinyin: 'yuán', translation: 'yuan', category: 'payment', difficulty: 'starter' },
  { id: 'p-wechat', hanzi: '微信', pinyin: 'wēixìn', translation: 'WeChat', category: 'payment', difficulty: 'easy' },
  { id: 'p-alipay', hanzi: '支付宝', pinyin: 'zhīfùbǎo', translation: 'Alipay', category: 'payment', difficulty: 'easy' },
  { id: 'p-cash', hanzi: '现金', pinyin: 'xiànjīn', translation: 'espèces', category: 'payment', difficulty: 'medium' },

  // Directions
  { id: 'd-where', hanzi: '在哪里', pinyin: 'zài nǎli', translation: 'où est…', category: 'directions', difficulty: 'easy', example: { hanzi: '厕所在哪里？', pinyin: 'cèsuǒ zài nǎli?', translation: 'où sont les toilettes ?' } },
  { id: 'd-toilet', hanzi: '厕所', pinyin: 'cèsuǒ', translation: 'toilettes', category: 'directions', difficulty: 'easy' },
  { id: 'd-left', hanzi: '左', pinyin: 'zuǒ', translation: 'gauche', category: 'directions', difficulty: 'starter' },
  { id: 'd-right', hanzi: '右', pinyin: 'yòu', translation: 'droite', category: 'directions', difficulty: 'starter' },
  { id: 'd-straight', hanzi: '一直走', pinyin: 'yìzhí zǒu', translation: 'tout droit', category: 'directions', difficulty: 'easy' },

  // Emergency
  { id: 'e-help', hanzi: '帮助', pinyin: 'bāngzhù', translation: 'aide', category: 'emergency', difficulty: 'easy' },
  { id: 'e-hospital', hanzi: '医院', pinyin: 'yīyuàn', translation: 'hôpital', category: 'emergency', difficulty: 'easy' },
  { id: 'e-doctor', hanzi: '医生', pinyin: 'yīshēng', translation: 'médecin', category: 'emergency', difficulty: 'easy' },
  { id: 'e-police', hanzi: '警察', pinyin: 'jǐngchá', translation: 'police', category: 'emergency', difficulty: 'easy' },

  // Numbers (1-10)
  { id: 'n-1', hanzi: '一', pinyin: 'yī', translation: 'un', category: 'numbers', difficulty: 'starter' },
  { id: 'n-2', hanzi: '二', pinyin: 'èr', translation: 'deux', category: 'numbers', difficulty: 'starter' },
  { id: 'n-3', hanzi: '三', pinyin: 'sān', translation: 'trois', category: 'numbers', difficulty: 'starter' },
  { id: 'n-4', hanzi: '四', pinyin: 'sì', translation: 'quatre', category: 'numbers', difficulty: 'starter' },
  { id: 'n-5', hanzi: '五', pinyin: 'wǔ', translation: 'cinq', category: 'numbers', difficulty: 'starter' },
  { id: 'n-6', hanzi: '六', pinyin: 'liù', translation: 'six', category: 'numbers', difficulty: 'starter' },
  { id: 'n-7', hanzi: '七', pinyin: 'qī', translation: 'sept', category: 'numbers', difficulty: 'starter' },
  { id: 'n-8', hanzi: '八', pinyin: 'bā', translation: 'huit (porte chance)', category: 'numbers', difficulty: 'starter' },
  { id: 'n-9', hanzi: '九', pinyin: 'jiǔ', translation: 'neuf', category: 'numbers', difficulty: 'starter' },
  { id: 'n-10', hanzi: '十', pinyin: 'shí', translation: 'dix', category: 'numbers', difficulty: 'starter' },
];

export const WORDS_BY_ID: Record<string, Word> = Object.fromEntries(
  SEED_WORDS.map((w) => [w.id, w]),
);

export function wordsByCategory(category: Word['category']): Word[] {
  return SEED_WORDS.filter((w) => w.category === category);
}

export function wordsByIds(ids: string[]): Word[] {
  return ids.map((id) => WORDS_BY_ID[id]).filter((w): w is Word => Boolean(w));
}
