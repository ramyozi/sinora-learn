/**
 * Format de dialogue Sinora Learn.
 *
 * V1 : structure JSON simple. Pas de variables, pas de conditions.
 * V2 : annotations character + city + vocabIds pour relier au reste du contenu.
 * Futur : bascule vers ink/inkjs quand on aura besoin de variables et branchements complexes.
 * L'interface du runner reste stable a chaque etape.
 */

import type { CharacterId } from '../characters/types';

export type SpeakerSide = 'user' | 'npc' | 'narrator';

export interface StoryChoice {
  /** Texte affiché au joueur (en français, traduction si besoin entre parenthèses). */
  label: string;
  /** Phrase chinoise effectivement dite (affichée après sélection). */
  utterance?: {
    hanzi: string;
    pinyin: string;
    translation: string;
  };
  /** Node id vers lequel ce choix mène. */
  next: string;
  /** Récompense XP optionnelle attribuée si ce choix est pris. */
  xp?: number;
}

export interface StoryLine {
  hanzi: string;
  pinyin: string;
  translation: string;
}

export interface StoryNode {
  id: string;
  speaker: SpeakerSide;
  speakerName?: string;
  /** V2 : reference vers Character pour afficher portrait et metadonnees. */
  characterId?: CharacterId;
  background?: string;
  line?: StoryLine;
  /** Note libre (narration, indication scénique). */
  note?: string;
  choices?: StoryChoice[];
  /** Si pas de choix : node suivant automatique. */
  next?: string;
  /** Si défini, le node termine le dialogue avec ce résumé. */
  end?: {
    title: string;
    summary: string;
    xp: number;
  };
}

export interface Story {
  id: string;
  start: string;
  nodes: Record<string, StoryNode>;
  /** V2 : personnages presents dans ce scenario. */
  characters?: CharacterId[];
  /** V2 : IDs de vocab mobilises (pour pre-requis et statistiques). */
  vocabIds?: string[];
}
