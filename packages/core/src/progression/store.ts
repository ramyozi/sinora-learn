'use client';

/**
 * Progression utilisateur : XP, niveau, streak, historique.
 *
 * Source de vérité côté client : Zustand store hydraté depuis IndexedDB
 * au montage. Toutes les mutations re-persistent.
 * V2 : detection automatique des achievements apres chaque mutation marquante.
 */

import { create } from 'zustand';
import { dbGet, dbSet } from '../storage';
import { detectUnlockedAchievements } from '../gamification/detection';

const STORE = 'progression';
const KEY = 'state';

export interface ProgressionState {
  xp: number;
  level: number;
  streak: number;
  lastActiveDay: string | null;
  completedLessons: string[];
  completedDialogues: string[];
  unlockedAchievements: string[];
  hydrated: boolean;
}

const initialState: ProgressionState = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDay: null,
  completedLessons: [],
  completedDialogues: [],
  unlockedAchievements: [],
  hydrated: false,
};

function xpForLevel(level: number): number {
  // Pallier doux : niveau 1 -> 100xp, niveau 2 -> 250, niveau 3 -> 450…
  return 100 + (level - 1) * 150;
}

function levelFromXp(xp: number): { level: number; intoLevel: number; needed: number } {
  let lvl = 1;
  let remaining = xp;
  while (remaining >= xpForLevel(lvl)) {
    remaining -= xpForLevel(lvl);
    lvl += 1;
  }
  return { level: lvl, intoLevel: remaining, needed: xpForLevel(lvl) };
}

function isoDay(d: Date = new Date()): string {
  return d.toISOString().slice(0, 10);
}

function isoDayBefore(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return isoDay(d);
}

interface ProgressionStore extends ProgressionState {
  hydrate: () => Promise<void>;
  addXp: (amount: number) => Promise<void>;
  markLessonDone: (lessonId: string, xp: number) => Promise<void>;
  markDialogueDone: (dialogueId: string, xp: number) => Promise<void>;
  touchStreak: () => Promise<void>;
  unlockAchievement: (id: string) => Promise<void>;
  /** Evalue toutes les conditions et unlock celles satisfaites. */
  detectAchievements: () => Promise<string[]>;
  reset: () => Promise<void>;
}

async function persist(state: ProgressionState): Promise<void> {
  // Strip Zustand-attached methods : IndexedDB structured clone rejects functions.
  const data = {
    xp: state.xp,
    level: state.level,
    streak: state.streak,
    lastActiveDay: state.lastActiveDay,
    completedLessons: state.completedLessons,
    completedDialogues: state.completedDialogues,
    unlockedAchievements: state.unlockedAchievements,
  };
  await dbSet(STORE, KEY, data);
}

export const useProgression = create<ProgressionStore>((set, get) => ({
  ...initialState,

  hydrate: async () => {
    if (get().hydrated) return;
    const raw = await dbGet<Omit<ProgressionState, 'hydrated'>>(STORE, KEY);
    if (raw) {
      set({ ...raw, hydrated: true });
    } else {
      set({ hydrated: true });
    }
  },

  addXp: async (amount) => {
    const next = { ...get(), xp: get().xp + amount };
    next.level = levelFromXp(next.xp).level;
    set(next);
    await persist(next);
  },

  markLessonDone: async (lessonId, xp) => {
    const current = get();
    if (current.completedLessons.includes(lessonId)) {
      await get().addXp(Math.floor(xp / 3));
      await get().touchStreak();
      await get().detectAchievements();
      return;
    }
    const next: ProgressionState = {
      ...current,
      xp: current.xp + xp,
      completedLessons: [...current.completedLessons, lessonId],
    };
    next.level = levelFromXp(next.xp).level;
    set(next);
    await persist(next);
    await get().touchStreak();
    await get().detectAchievements();
  },

  markDialogueDone: async (dialogueId, xp) => {
    const current = get();
    const already = current.completedDialogues.includes(dialogueId);
    const nextDialogues = already ? current.completedDialogues : [...current.completedDialogues, dialogueId];
    const next: ProgressionState = {
      ...current,
      xp: current.xp + (already ? Math.floor(xp / 3) : xp),
      completedDialogues: nextDialogues,
    };
    next.level = levelFromXp(next.xp).level;
    set(next);
    await persist(next);
    await get().touchStreak();
    await get().detectAchievements();
  },

  touchStreak: async () => {
    const current = get();
    const today = isoDay();
    if (current.lastActiveDay === today) return;
    const newStreak =
      current.lastActiveDay === isoDayBefore(today) ? current.streak + 1 : 1;
    const next: ProgressionState = {
      ...current,
      streak: newStreak,
      lastActiveDay: today,
    };
    set(next);
    await persist(next);
    await get().detectAchievements();
  },

  unlockAchievement: async (id) => {
    const current = get();
    if (current.unlockedAchievements.includes(id)) return;
    const next: ProgressionState = {
      ...current,
      unlockedAchievements: [...current.unlockedAchievements, id],
    };
    set(next);
    await persist(next);
  },

  detectAchievements: async () => {
    const current = get();
    const eligible = detectUnlockedAchievements({
      xp: current.xp,
      level: current.level,
      streak: current.streak,
      completedLessons: current.completedLessons,
      completedDialogues: current.completedDialogues,
    });
    const fresh = eligible.filter((id) => !current.unlockedAchievements.includes(id));
    if (fresh.length === 0) return [];
    const next: ProgressionState = {
      ...current,
      unlockedAchievements: [...current.unlockedAchievements, ...fresh],
    };
    set(next);
    await persist(next);
    return fresh;
  },

  reset: async () => {
    set({ ...initialState, hydrated: true });
    await persist({ ...initialState, hydrated: true });
  },
}));

export { xpForLevel, levelFromXp };
