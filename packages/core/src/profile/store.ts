'use client';

/**
 * Profil utilisateur : données capturées pendant l'onboarding.
 */

import { create } from 'zustand';
import { dbGet, dbSet } from '../storage';

const STORE = 'profile';
const KEY = 'state';

export type LearnerLevel = 'discover' | 'know-basics' | 'rebuilding';
export type DailyGoal = 5 | 10 | 15 | 25;
export type LearnerStyle = 'casual' | 'serious' | 'travel-focused';
/**
 * Modes de quiz disponibles.
 *
 * V1 : `comprehension`, `writing`, `mixed` (alternance comp + writing).
 * V2 : ajout de `mixed-v2` qui exploite le quiz engine V2 (tone, fill,
 * reorder, matching en plus du QCM). Les anciens modes restent valides.
 */
export type QuizMode = 'comprehension' | 'writing' | 'mixed' | 'mixed-v2';

export interface ProfileState {
  hydrated: boolean;
  onboardingComplete: boolean;
  displayName: string | null;
  level: LearnerLevel | null;
  dailyGoalMinutes: DailyGoal | null;
  travelPlanned: boolean | null;
  favoriteCity: string | null;
  style: LearnerStyle | null;
  quizMode: QuizMode;
  /** V2 : densite augmentee, animations reduites. */
  compactMode: boolean;
  createdAt: string | null;
}

const initialState: ProfileState = {
  hydrated: false,
  onboardingComplete: false,
  displayName: null,
  level: null,
  dailyGoalMinutes: null,
  travelPlanned: null,
  favoriteCity: null,
  style: null,
  quizMode: 'comprehension',
  compactMode: false,
  createdAt: null,
};

interface ProfileStore extends ProfileState {
  hydrate: () => Promise<void>;
  setField: <K extends keyof ProfileState>(key: K, value: ProfileState[K]) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  reset: () => Promise<void>;
}

async function persist(state: ProfileState): Promise<void> {
  // Strip non-serializable methods that Zustand attached to the store object.
  const data = {
    onboardingComplete: state.onboardingComplete,
    displayName: state.displayName,
    level: state.level,
    dailyGoalMinutes: state.dailyGoalMinutes,
    travelPlanned: state.travelPlanned,
    favoriteCity: state.favoriteCity,
    style: state.style,
    quizMode: state.quizMode,
    compactMode: state.compactMode,
    createdAt: state.createdAt,
  };
  await dbSet(STORE, KEY, data);
}

export const useProfile = create<ProfileStore>((set, get) => ({
  ...initialState,

  hydrate: async () => {
    if (get().hydrated) return;
    const raw = await dbGet<Omit<ProfileState, 'hydrated'>>(STORE, KEY);
    if (raw) set({ ...raw, hydrated: true });
    else set({ hydrated: true });
  },

  setField: async (key, value) => {
    const next = { ...get(), [key]: value };
    set(next);
    await persist(next);
  },

  completeOnboarding: async () => {
    const next: ProfileState = {
      ...get(),
      onboardingComplete: true,
      createdAt: get().createdAt ?? new Date().toISOString(),
    };
    set(next);
    await persist(next);
  },

  reset: async () => {
    set({ ...initialState, hydrated: true });
    await persist({ ...initialState, hydrated: true });
  },
}));
