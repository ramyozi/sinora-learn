/**
 * Gamification V2 : achievements et daily quests.
 *
 * Detection cote client uniquement. Aucun appel reseau.
 */

export type AchievementCategory =
  | 'words'
  | 'streak'
  | 'writing'
  | 'dialogues'
  | 'tones'
  | 'travel'
  | 'meta';

export type AchievementTone = 'bronze' | 'silver' | 'gold' | 'jade' | 'cinnabar';

export type AchievementCondition =
  | { kind: 'xpReached'; threshold: number }
  | { kind: 'levelReached'; threshold: number }
  | { kind: 'streakDays'; threshold: number }
  | { kind: 'lessonsCompleted'; threshold: number }
  | { kind: 'dialoguesCompleted'; threshold: number }
  | { kind: 'specificLesson'; lessonId: string }
  | { kind: 'specificDialogue'; dialogueId: string }
  | { kind: 'allDialoguesInCity'; city: string }
  | { kind: 'combo'; conditions: AchievementCondition[] };

export interface Achievement {
  id: string;
  category: AchievementCategory;
  title: string;
  description: string;
  /** Nom d'icone lucide-react (ex: 'Trophy', 'Flame'). */
  icon: string;
  tone: AchievementTone;
  condition: AchievementCondition;
  /** Cache jusqu'au unlock pour l'effet surprise. */
  hidden?: boolean;
  xpReward: number;
}

export type DailyQuestKind =
  | 'completeLessonCount'
  | 'completeDialogueCount'
  | 'reachLevel'
  | 'maintainStreak';

export interface DailyQuest {
  id: string;
  /** YYYY-MM-DD local. */
  date: string;
  kind: DailyQuestKind;
  title: string;
  description: string;
  target: number;
  /** Recompense XP a octroyer une seule fois quand target atteint. */
  xpReward: number;
}

export interface DailyQuestProgress {
  /** Snapshot at quest creation : compteur global au depart pour calculer le delta. */
  baseline: number;
  /** Compteur courant (= baseline + progress). */
  current: number;
  claimed: boolean;
}
