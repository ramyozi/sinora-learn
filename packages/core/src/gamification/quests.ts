import type { DailyQuest, DailyQuestKind } from './types';

interface QuestTemplate {
  kind: DailyQuestKind;
  title: string;
  description: string;
  target: number;
  xpReward: number;
}

const TEMPLATES: QuestTemplate[] = [
  {
    kind: 'completeLessonCount',
    title: 'Une lecon aujourd\'hui',
    description: 'Termine une lecon dans la journee.',
    target: 1,
    xpReward: 30,
  },
  {
    kind: 'completeLessonCount',
    title: 'Double dose',
    description: 'Termine deux lecons.',
    target: 2,
    xpReward: 60,
  },
  {
    kind: 'completeDialogueCount',
    title: 'Un dialogue',
    description: 'Termine un scenario.',
    target: 1,
    xpReward: 40,
  },
  {
    kind: 'reachLevel',
    title: 'Pousse ton niveau',
    description: 'Gagne un niveau aujourd\'hui.',
    target: 1,
    xpReward: 25,
  },
  {
    kind: 'maintainStreak',
    title: 'Garde le streak',
    description: 'Active un jour de plus pour ton streak.',
    target: 1,
    xpReward: 15,
  },
];

/**
 * Hash deterministe simple (32 bits) sur une chaine. Suffisant pour
 * piocher dans un tableau de templates de facon reproductible.
 */
function hash32(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Selectionne `count` templates distincts a partir d'une seed deterministe.
 */
function pickTemplates(seed: number, count: number): QuestTemplate[] {
  const pool = TEMPLATES.slice();
  const out: QuestTemplate[] = [];
  let s = seed;
  for (let i = 0; i < count && pool.length > 0; i++) {
    // Linear congruential generator simple
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const idx = s % pool.length;
    out.push(pool[idx]!);
    pool.splice(idx, 1);
  }
  return out;
}

/**
 * Genere les 3 daily quests pour une journee donnee.
 *
 * Determinisme : meme date + meme profile id -> memes quetes.
 * On utilise (date + profileId) comme seed pour eviter que tous les users
 * aient les memes quetes le meme jour.
 */
export function generateDailyQuests(
  date: string,
  profileSeed: string,
  count = 3,
): DailyQuest[] {
  const seed = hash32(`${date}|${profileSeed}`);
  const picked = pickTemplates(seed, count);
  return picked.map((tpl, i) => ({
    id: `${date}-${tpl.kind}-${i}`,
    date,
    kind: tpl.kind,
    title: tpl.title,
    description: tpl.description,
    target: tpl.target,
    xpReward: tpl.xpReward,
  }));
}
