/**
 * Types de contenu Sinora Learn.
 *
 * Le contenu est typé strictement pour qu'on puisse l'enrichir
 * sans casser les écrans qui le consomment.
 *
 * V2 : ajout des champs hsk, tonePattern, components, similarTo, appearsIn.
 * Tous les champs ajoutés sont optionnels — les datasets V1 restent valides.
 */

export type Difficulty = 'starter' | 'easy' | 'medium' | 'hard';

/**
 * Catégories de vocabulaire.
 *
 * V1 : 12 catégories de survie voyage.
 * V2 : ajout de catégories plus fines (airport, metro, taxi, food, drink,
 * wechat-alipay, family, work, medical, internet, lifestyle, negotiation).
 *
 * Les anciennes catégories restent utilisables ; les nouvelles permettent
 * une filtration plus précise dans les écrans V2 (paths, travel mode).
 */
export type WordCategory =
  // V1 (conservées)
  | 'greetings'
  | 'transport'
  | 'restaurant'
  | 'hotel'
  | 'shopping'
  | 'payment'
  | 'directions'
  | 'emergency'
  | 'social'
  | 'numbers'
  | 'time'
  | 'culture'
  // V2 (granularité voyage)
  | 'airport'
  | 'metro'
  | 'taxi'
  | 'train'
  | 'food'
  | 'drink'
  | 'negotiation'
  | 'wechat-alipay'
  | 'family'
  | 'work'
  | 'medical'
  | 'internet'
  | 'lifestyle';

/**
 * Tons du mandarin standard.
 *
 * 1 = ton plat (¯), 2 = montant (´), 3 = descendant-montant (ˇ),
 * 4 = descendant (`), 5 = neutre (sans marque).
 *
 * Un mot composé porte un pattern de plusieurs tons (一个 = [1, 5]).
 */
export type Tone = 1 | 2 | 3 | 4 | 5;
export type TonePattern = Tone[];

/**
 * Niveau HSK officiel (test de compétence en chinois).
 *
 * En V2, on couvre HSK 1 (~150 mots) et amorce HSK 2.
 * `null` = mot voyage hors-HSK (utile mais pas dans la liste officielle).
 */
export type HskLevel = 1 | 2 | 3 | null;

/**
 * Villes chinoises proposées dans l'onboarding et le travel mode.
 * Influence le vocabulaire prioritaire et les dialogues.
 */
export type City = 'Beijing' | 'Shanghai' | 'Guangzhou' | 'Xi\'an' | 'Chengdu' | 'Chongqing';

/**
 * Phrase d'exemple contextuelle.
 *
 * En V1, juste hanzi/pinyin/translation.
 * En V2, on peut associer un locuteur (un personnage) et un audio dédié.
 */
export interface ExampleSentence {
  hanzi: string;
  pinyin: string;
  translation: string;
  /** ID d'un personnage pour le rendu (voix + portrait). V2+. */
  speakerId?: string;
  /** URL d'asset audio pré-enregistré. V2.x. */
  audio?: string;
}

export interface Word {
  id: string;
  hanzi: string;
  pinyin: string;
  translation: string;
  /** Sens littéral, utile pour comprendre la composition. */
  literal?: string;
  category: WordCategory;
  difficulty: Difficulty;
  example?: ExampleSentence;
  tags?: string[];
  /** URL audio principal (voix native). */
  audio?: string;
  /** URL audio version lente (pédagogique). V2+. */
  audioSlow?: string;

  // V2 — métadonnées pédagogiques

  /** Niveau HSK officiel (1, 2, 3) ou null pour vocabulaire voyage hors-HSK. */
  hsk?: HskLevel;
  /** Pattern de tons, un nombre par syllabe (你好 → [3, 3]). */
  tonePattern?: TonePattern;
  /** Composants/radicaux d'un caractère composé (清 → ['氵', '青']). */
  components?: string[];
  /** Mots à confondre, utilisés comme distracteurs intelligents dans les quiz. */
  similarTo?: string[];
  /** Scènes/dialogues où le mot apparaît naturellement. */
  appearsIn?: string[];
  /** Villes où ce mot/sens est spécifique (ex: dialecte local). */
  citySpecific?: City[];
}

export type LessonTone = 'primary' | 'accent' | 'success' | 'muted';

export type LessonBackground =
  | 'teahouse'
  | 'street'
  | 'metro'
  | 'market'
  | 'hotel'
  | 'park'
  | 'office'
  | 'restaurant';

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: WordCategory;
  difficulty: Difficulty;
  description: string;
  icon: string;
  tone: LessonTone;
  wordIds: string[];
  xpReward: number;
  /** V2 : leçon liée à un niveau HSK pour les paths. */
  hsk?: HskLevel;
  /** V2 : objectif court et concret de la lecon. */
  mission?: string;
  /** V2 : intro narrative pour planter la scene. */
  sceneIntro?: string;
  /** V2 : personnage compagnon qui accompagne la lecon. Defaut mei. */
  companionId?: string;
  /** V2 : decor associe pour palette visuelle. */
  background?: LessonBackground;
}

export interface DialogueScene {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  tone: LessonTone;
  difficulty: Difficulty;
  estimatedMinutes: number;
  /** Reference to an inkjs JSON story (loaded lazily). */
  storyId: string;
  /** V2 : ville cadre du scenario. */
  city?: City;
  /** V2 : IDs des personnages presents. Utile pour pre-affichage et filtre. */
  characterIds?: string[];
}

/**
 * Catégories de cartes culturelles.
 * V2 étend la liste pour couvrir étiquette, internet, superstitions, etc.
 */
export type CultureCategory =
  | 'etiquette'
  | 'food'
  | 'apps'
  | 'transport'
  | 'travel-tip'
  // V2
  | 'internet'
  | 'superstition'
  | 'lifestyle'
  | 'regional'
  | 'language';

export interface CultureCard {
  id: string;
  title: string;
  icon: string;
  body: string;
  category: CultureCategory;
  /** Contexte régional optionnel pour les cartes spécifiques. */
  region?: City | 'mainland' | 'south' | 'north';
}

export interface CharacterPortrait {
  id: string;
  name: string;
  hanzi: string;
  role: string;
  description: string;
  /** Tone alias for the design system. */
  color: LessonTone;
}
