import type { LearningPath, PathId } from './types';

import { TRAVEL_SURVIVAL_PATH } from './travel-survival';
import { HSK1_FOUNDATIONS_PATH } from './hsk1-foundations';

export const PATHS: LearningPath[] = [TRAVEL_SURVIVAL_PATH, HSK1_FOUNDATIONS_PATH];

export const PATH_BY_ID: Record<PathId, LearningPath> = {
  'travel-survival': TRAVEL_SURVIVAL_PATH,
  'hsk1-foundations': HSK1_FOUNDATIONS_PATH,
};

export const PATH_BY_SLUG: Record<string, LearningPath> = Object.fromEntries(
  PATHS.map((p) => [p.slug, p]),
);

export { TRAVEL_SURVIVAL_PATH, HSK1_FOUNDATIONS_PATH };
export type { LearningPath, PathChapter, PathUnit, PathId } from './types';
