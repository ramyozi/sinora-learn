/**
 * Learning paths V2 : parcours guides organises en chapitres.
 *
 * Reference les lessons et dialogues existants. Pas de contenu propre :
 * un path est un agencement curate.
 */

import type { LessonTone } from '../types';

export type PathId = 'travel-survival' | 'hsk1-foundations';

export type PathUnit =
  | { kind: 'lesson'; lessonId: string }
  | { kind: 'dialogue'; dialogueId: string }
  | { kind: 'milestone'; title: string; description: string };

export interface PathChapter {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  tone: LessonTone;
  units: PathUnit[];
}

export interface LearningPath {
  id: PathId;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  /** Couleur d'accent globale du parcours. */
  tone: LessonTone;
  estimatedHours: number;
  chapters: PathChapter[];
}
