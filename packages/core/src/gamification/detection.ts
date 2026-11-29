import { DIALOGUES } from '@sinora-learn/content';

import { ACHIEVEMENTS } from './achievements';
import type { Achievement, AchievementCondition } from './types';

/**
 * Snapshot minimal de la progression pour evaluer les conditions.
 * Decouple le store du module d'evaluation.
 */
export interface ProgressionSnapshot {
  xp: number;
  level: number;
  streak: number;
  completedLessons: string[];
  completedDialogues: string[];
}

/**
 * Retourne les IDs d'achievements satisfaits par ce snapshot.
 * N'effectue aucune mutation : le caller filtre puis unlock.
 */
export function detectUnlockedAchievements(
  snapshot: ProgressionSnapshot,
): string[] {
  return ACHIEVEMENTS.filter((a) => evaluateCondition(a.condition, snapshot)).map(
    (a) => a.id,
  );
}

function evaluateCondition(
  condition: AchievementCondition,
  s: ProgressionSnapshot,
): boolean {
  switch (condition.kind) {
    case 'xpReached':
      return s.xp >= condition.threshold;
    case 'levelReached':
      return s.level >= condition.threshold;
    case 'streakDays':
      return s.streak >= condition.threshold;
    case 'lessonsCompleted':
      return s.completedLessons.length >= condition.threshold;
    case 'dialoguesCompleted':
      return s.completedDialogues.length >= condition.threshold;
    case 'specificLesson':
      return s.completedLessons.includes(condition.lessonId);
    case 'specificDialogue':
      return s.completedDialogues.includes(condition.dialogueId);
    case 'allDialoguesInCity': {
      const cityDialogues = DIALOGUES.filter((d) => d.city === condition.city).map(
        (d) => d.id,
      );
      if (cityDialogues.length === 0) return false;
      return cityDialogues.every((id) => s.completedDialogues.includes(id));
    }
    case 'combo':
      return condition.conditions.every((c) => evaluateCondition(c, s));
  }
}

/** Map id -> Achievement pour helper UI. */
export function achievementById(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id);
}
