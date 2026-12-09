import type { LearningPath, PathId } from './types';

import { TRAVEL_SURVIVAL_PATH } from './travel-survival';

export const PATHS: LearningPath[] = [TRAVEL_SURVIVAL_PATH];

export const PATH_BY_ID: Record<PathId, LearningPath | undefined> = {
  'travel-survival': TRAVEL_SURVIVAL_PATH,
  'hsk1-foundations': undefined,
};

export const PATH_BY_SLUG: Record<string, LearningPath> = Object.fromEntries(
  PATHS.map((p) => [p.slug, p]),
);

export { TRAVEL_SURVIVAL_PATH };
export type { LearningPath, PathChapter, PathUnit, PathId } from './types';
