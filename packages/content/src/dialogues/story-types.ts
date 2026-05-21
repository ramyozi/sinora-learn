/**
 * Format de dialogue Sinora Learn : V1.
 *
 * On utilise un format JSON simple plutôt qu'un binaire inkjs pour cette V1.
 * Quand le moteur de scénario gagnera en complexité (variables, conditions,
 * boucles), on basculera vers ink/inkjs. L'interface du runner restera la même.
 */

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
}
