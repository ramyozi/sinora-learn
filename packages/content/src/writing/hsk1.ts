/**
 * Caractères HSK1 pour le module écriture.
 *
 * On reste sur les caractères les plus fréquents et utiles en voyage.
 * Pour chacun : pinyin, traduction française rapide, exemple de mot,
 * nombre de traits (utile pour trier par difficulté).
 *
 * Liste calibrée à ~50 caractères pour la V1 du module : permet d'avoir
 * un dataset à la fois solide en révision SRS et atteignable en quelques
 * semaines de pratique.
 *
 * V2 : components ajoutes pour les caracteres composes (radicaux pedagogiques).
 */

import type { CharacterCard, CharacterGroup } from '../types-writing';

export type { CharacterGroup };

export const HSK1_CHARACTERS: CharacterCard[] = [
  // Pronoms / personnes
  { id: 'c-wo', hanzi: '我', pinyin: 'wǒ', meaning: 'je, moi', strokes: 7, group: 'people' },
  { id: 'c-ni', hanzi: '你', pinyin: 'nǐ', meaning: 'tu, toi', strokes: 7, group: 'people', components: ['亻', '尔'] },
  { id: 'c-ta-m', hanzi: '他', pinyin: 'tā', meaning: 'il', strokes: 5, group: 'people', components: ['亻', '也'] },
  { id: 'c-ta-f', hanzi: '她', pinyin: 'tā', meaning: 'elle', strokes: 6, group: 'people', components: ['女', '也'] },
  { id: 'c-ren', hanzi: '人', pinyin: 'rén', meaning: 'personne', strokes: 2, group: 'people' },

  // Salutations / mots fonctionnels
  { id: 'c-hao', hanzi: '好', pinyin: 'hǎo', meaning: 'bien, bon', strokes: 6, group: 'common', components: ['女', '子'] },
  { id: 'c-bu', hanzi: '不', pinyin: 'bù', meaning: 'non, ne pas', strokes: 4, group: 'common' },
  { id: 'c-shi', hanzi: '是', pinyin: 'shì', meaning: 'être', strokes: 9, group: 'common', components: ['日', '正'] },
  { id: 'c-you', hanzi: '有', pinyin: 'yǒu', meaning: 'avoir', strokes: 6, group: 'common', components: ['大', '月'] },
  { id: 'c-ma', hanzi: '吗', pinyin: 'ma', meaning: 'particule interrogative', strokes: 6, group: 'common', components: ['口', '马'] },
  { id: 'c-de', hanzi: '的', pinyin: 'de', meaning: 'particule possessive', strokes: 8, group: 'common', components: ['白', '勺'] },
  { id: 'c-le', hanzi: '了', pinyin: 'le', meaning: 'particule (action accomplie)', strokes: 2, group: 'common' },
  { id: 'c-zai', hanzi: '在', pinyin: 'zài', meaning: 'à, dans, en train de', strokes: 6, group: 'common', components: ['才', '土'] },

  // Chiffres
  { id: 'c-yi', hanzi: '一', pinyin: 'yī', meaning: 'un', strokes: 1, group: 'numbers' },
  { id: 'c-er', hanzi: '二', pinyin: 'èr', meaning: 'deux', strokes: 2, group: 'numbers' },
  { id: 'c-san', hanzi: '三', pinyin: 'sān', meaning: 'trois', strokes: 3, group: 'numbers' },
  { id: 'c-si', hanzi: '四', pinyin: 'sì', meaning: 'quatre', strokes: 5, group: 'numbers' },
  { id: 'c-wu', hanzi: '五', pinyin: 'wǔ', meaning: 'cinq', strokes: 4, group: 'numbers' },
  { id: 'c-liu', hanzi: '六', pinyin: 'liù', meaning: 'six', strokes: 4, group: 'numbers' },
  { id: 'c-qi', hanzi: '七', pinyin: 'qī', meaning: 'sept', strokes: 2, group: 'numbers' },
  { id: 'c-ba', hanzi: '八', pinyin: 'bā', meaning: 'huit', strokes: 2, group: 'numbers' },
  { id: 'c-jiu', hanzi: '九', pinyin: 'jiǔ', meaning: 'neuf', strokes: 2, group: 'numbers' },
  { id: 'c-shi-10', hanzi: '十', pinyin: 'shí', meaning: 'dix', strokes: 2, group: 'numbers' },

  // Nature / temps
  { id: 'c-ri', hanzi: '日', pinyin: 'rì', meaning: 'jour, soleil', strokes: 4, group: 'nature' },
  { id: 'c-yue', hanzi: '月', pinyin: 'yuè', meaning: 'mois, lune', strokes: 4, group: 'nature' },
  { id: 'c-nian', hanzi: '年', pinyin: 'nián', meaning: 'année', strokes: 6, group: 'nature' },
  { id: 'c-shui', hanzi: '水', pinyin: 'shuǐ', meaning: 'eau', strokes: 4, group: 'nature' },
  { id: 'c-huo', hanzi: '火', pinyin: 'huǒ', meaning: 'feu', strokes: 4, group: 'nature' },
  { id: 'c-shan', hanzi: '山', pinyin: 'shān', meaning: 'montagne', strokes: 3, group: 'nature' },

  // Verbes courants
  { id: 'c-qu', hanzi: '去', pinyin: 'qù', meaning: 'aller', strokes: 5, group: 'verbs', components: ['土', '厶'] },
  { id: 'c-lai', hanzi: '来', pinyin: 'lái', meaning: 'venir', strokes: 7, group: 'verbs' },
  { id: 'c-chi', hanzi: '吃', pinyin: 'chī', meaning: 'manger', strokes: 6, group: 'verbs', components: ['口', '乞'] },
  { id: 'c-he', hanzi: '喝', pinyin: 'hē', meaning: 'boire', strokes: 12, group: 'verbs', components: ['口', '曷'] },
  { id: 'c-shuo', hanzi: '说', pinyin: 'shuō', meaning: 'parler, dire', strokes: 9, group: 'verbs', components: ['讠', '兑'] },
  { id: 'c-kan', hanzi: '看', pinyin: 'kàn', meaning: 'regarder, lire', strokes: 9, group: 'verbs', components: ['手', '目'] },
  { id: 'c-xie', hanzi: '写', pinyin: 'xiě', meaning: 'écrire', strokes: 5, group: 'verbs' },
  { id: 'c-ai', hanzi: '爱', pinyin: 'ài', meaning: 'aimer', strokes: 10, group: 'verbs', components: ['爫', '冖', '心', '友'] },

  // Famille
  { id: 'c-mama', hanzi: '妈', pinyin: 'mā', meaning: 'maman', strokes: 6, group: 'people', components: ['女', '马'] },
  { id: 'c-baba', hanzi: '爸', pinyin: 'bà', meaning: 'papa', strokes: 8, group: 'people', components: ['父', '巴'] },
  { id: 'c-jia', hanzi: '家', pinyin: 'jiā', meaning: 'famille, maison', strokes: 10, group: 'people', components: ['宀', '豕'] },

  // Lieux / direction
  { id: 'c-zhong', hanzi: '中', pinyin: 'zhōng', meaning: 'milieu (Chine)', strokes: 4, group: 'places', components: ['口', '丨'] },
  { id: 'c-guo', hanzi: '国', pinyin: 'guó', meaning: 'pays', strokes: 8, group: 'places', components: ['囗', '玉'] },
  { id: 'c-shang', hanzi: '上', pinyin: 'shàng', meaning: 'haut, monter', strokes: 3, group: 'places' },
  { id: 'c-xia', hanzi: '下', pinyin: 'xià', meaning: 'bas, descendre', strokes: 3, group: 'places' },
  { id: 'c-da', hanzi: '大', pinyin: 'dà', meaning: 'grand', strokes: 3, group: 'common' },
  { id: 'c-xiao', hanzi: '小', pinyin: 'xiǎo', meaning: 'petit', strokes: 3, group: 'common' },

  // Couleurs / qualifiants
  { id: 'c-hong', hanzi: '红', pinyin: 'hóng', meaning: 'rouge', strokes: 6, group: 'common', components: ['纟', '工'] },
  { id: 'c-bai', hanzi: '白', pinyin: 'bái', meaning: 'blanc', strokes: 5, group: 'common' },

  // Objets très utiles voyage
  { id: 'c-cha', hanzi: '茶', pinyin: 'chá', meaning: 'thé', strokes: 9, group: 'food', components: ['艹', '余'] },
  { id: 'c-fan', hanzi: '饭', pinyin: 'fàn', meaning: 'repas, riz cuit', strokes: 7, group: 'food', components: ['饣', '反'] },
  { id: 'c-qian', hanzi: '钱', pinyin: 'qián', meaning: 'argent', strokes: 10, group: 'common', components: ['钅', '戋'] },
];

export const HSK1_BY_ID: Record<string, CharacterCard> = Object.fromEntries(
  HSK1_CHARACTERS.map((c) => [c.id, c]),
);

export const HSK1_BY_HANZI: Record<string, CharacterCard> = Object.fromEntries(
  HSK1_CHARACTERS.map((c) => [c.hanzi, c]),
);

export const CHARACTER_GROUPS: CharacterGroup[] = [
  'people',
  'common',
  'numbers',
  'nature',
  'verbs',
  'places',
  'food',
];

export function charactersByGroup(group: CharacterGroup): CharacterCard[] {
  return HSK1_CHARACTERS.filter((c) => c.group === group);
}
