/**
 * SRS dédié à l'écriture des caractères.
 *
 * Architecture identique au SRS vocabulaire (ts-fsrs / FSRS-4.5) mais sur
 * une table séparée `writing-cards`. Une carte = un caractère ; la note vient
 * du score du quiz hanzi-writer (totalMistakes converti en grade).
 *
 * Garder les deux SRS séparés permet de :
 *   - réviser un mot sans réviser son écriture (et inversement)
 *   - exposer des statistiques distinctes à l'utilisateur
 *   - calibrer indépendamment les rythmes (l'écriture demande plus de revoir)
 */

import { fsrs, generatorParameters, Rating, State, createEmptyCard, type Card, type Grade } from 'ts-fsrs';
import { dbAll, dbDelete, dbGet, dbSet } from '../storage';

const STORE = 'writing-cards';
const params = generatorParameters({ enable_fuzz: true });
const scheduler = fsrs(params);

export type WritingGrade = 'again' | 'hard' | 'good' | 'easy';

const GRADE_MAP: Record<WritingGrade, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

export interface WritingCard {
  /** ID du caractère (référence à `CharacterCard.id`). */
  characterId: string;
  card: Card;
  lastGrade?: WritingGrade;
  reviewedAt?: string;
  /** Score de précision en pourcentage (0-100) au dernier quiz. */
  lastScore?: number;
}

function isoNow(): string {
  return new Date().toISOString();
}

function reviveCard(raw: WritingCard | undefined): WritingCard | undefined {
  if (!raw) return raw;
  const c = raw.card;
  return {
    ...raw,
    card: {
      ...c,
      due: new Date(c.due),
      last_review: c.last_review ? new Date(c.last_review) : undefined,
    } as Card,
  };
}

export async function getWritingCard(characterId: string): Promise<WritingCard | undefined> {
  const raw = await dbGet<WritingCard>(STORE, characterId);
  return reviveCard(raw);
}

export async function getOrCreateWritingCard(characterId: string): Promise<WritingCard> {
  const existing = await getWritingCard(characterId);
  if (existing) return existing;
  const fresh: WritingCard = { characterId, card: createEmptyCard() };
  await dbSet(STORE, characterId, fresh);
  return fresh;
}

/**
 * Convertit un score de précision en grade FSRS.
 *   >= 90 -> easy
 *   70-89 -> good
 *   40-69 -> hard
 *   < 40  -> again
 */
export function scoreToGrade(score: number): WritingGrade {
  if (score >= 90) return 'easy';
  if (score >= 70) return 'good';
  if (score >= 40) return 'hard';
  return 'again';
}

export async function reviewWriting(
  characterId: string,
  gradeOrScore: WritingGrade | { score: number },
): Promise<WritingCard> {
  const current = await getOrCreateWritingCard(characterId);
  const grade = typeof gradeOrScore === 'object' ? scoreToGrade(gradeOrScore.score) : gradeOrScore;
  const rating = GRADE_MAP[grade];
  const result = scheduler.next(current.card, new Date(), rating);
  const next: WritingCard = {
    characterId,
    card: result.card,
    lastGrade: grade,
    reviewedAt: isoNow(),
    ...(typeof gradeOrScore === 'object' ? { lastScore: gradeOrScore.score } : {}),
  };
  await dbSet(STORE, characterId, next);
  return next;
}

export async function dueWritingCards(now: Date = new Date()): Promise<WritingCard[]> {
  const all = await dbAll<WritingCard>(STORE);
  return all
    .map((entry) => reviveCard(entry.value))
    .filter((c): c is WritingCard => Boolean(c))
    .filter((c) => c.card.due.getTime() <= now.getTime())
    .sort((a, b) => a.card.due.getTime() - b.card.due.getTime());
}

export async function allWritingCards(): Promise<WritingCard[]> {
  const all = await dbAll<WritingCard>(STORE);
  return all.map((entry) => reviveCard(entry.value)).filter((c): c is WritingCard => Boolean(c));
}

export async function resetWritingCard(characterId: string): Promise<void> {
  await dbDelete(STORE, characterId);
}

export interface WritingStats {
  total: number;
  newCount: number;
  learning: number;
  review: number;
  dueNow: number;
  averageScore: number | null;
}

export async function writingStats(now: Date = new Date()): Promise<WritingStats> {
  const cards = await allWritingCards();
  const scored = cards.filter((c) => typeof c.lastScore === 'number');
  const averageScore =
    scored.length === 0 ? null : Math.round(scored.reduce((s, c) => s + (c.lastScore ?? 0), 0) / scored.length);

  return cards.reduce(
    (acc, c) => {
      acc.total += 1;
      if (c.card.state === State.New) acc.newCount += 1;
      else if (c.card.state === State.Learning || c.card.state === State.Relearning) acc.learning += 1;
      else if (c.card.state === State.Review) acc.review += 1;
      if (c.card.due.getTime() <= now.getTime()) acc.dueNow += 1;
      return acc;
    },
    { total: 0, newCount: 0, learning: 0, review: 0, dueNow: 0, averageScore } as WritingStats,
  );
}

/**
 * Stats etendues V2 : maitrise, faiblesses, total reviews.
 *
 * `mastered` : caracteres avec lastScore >= 85 (consideres fluents).
 * `weak`     : caracteres avec lastScore < 50 apres au moins 1 review.
 * `totalReviews` : somme des `reps` FSRS sur toutes les cards.
 */
export interface ExtendedWritingStats extends WritingStats {
  mastered: number;
  weak: number;
  totalReviews: number;
  weakHanziIds: string[];
  masteredHanziIds: string[];
}

export async function extendedWritingStats(
  now: Date = new Date(),
): Promise<ExtendedWritingStats> {
  const cards = await allWritingCards();
  const base = await writingStats(now);
  let mastered = 0;
  let weak = 0;
  let totalReviews = 0;
  const weakHanziIds: string[] = [];
  const masteredHanziIds: string[] = [];

  for (const c of cards) {
    totalReviews += c.card.reps ?? 0;
    if (typeof c.lastScore === 'number') {
      if (c.lastScore >= 85) {
        mastered += 1;
        masteredHanziIds.push(c.characterId);
      } else if (c.lastScore < 50 && (c.card.reps ?? 0) >= 1) {
        weak += 1;
        weakHanziIds.push(c.characterId);
      }
    }
  }

  return {
    ...base,
    mastered,
    weak,
    totalReviews,
    weakHanziIds,
    masteredHanziIds,
  };
}
