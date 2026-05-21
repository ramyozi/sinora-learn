/**
 * Moteur SRS basé sur ts-fsrs (FSRS-4.5).
 *
 * Une carte = un mot dans la mémoire de l'utilisateur. À chaque révision,
 * l'utilisateur donne une note (again / hard / good / easy), le moteur
 * recalcule la prochaine échéance.
 */

import {
  fsrs,
  generatorParameters,
  Rating,
  State,
  createEmptyCard,
  type Card,
  type Grade,
} from 'ts-fsrs';
import { dbAll, dbDelete, dbGet, dbSet } from '../storage';

const STORE = 'srs-cards';
const params = generatorParameters({ enable_fuzz: true });
const scheduler = fsrs(params);

export type ReviewGrade = 'again' | 'hard' | 'good' | 'easy';

const GRADE_MAP: Record<ReviewGrade, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

export interface SrsCard {
  wordId: string;
  card: Card;
  lastGrade?: ReviewGrade;
  reviewedAt?: string;
}

function isoNow(): string {
  return new Date().toISOString();
}

function reviveCard(raw: SrsCard | undefined): SrsCard | undefined {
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

export async function getCard(wordId: string): Promise<SrsCard | undefined> {
  const raw = await dbGet<SrsCard>(STORE, wordId);
  return reviveCard(raw);
}

export async function getOrCreateCard(wordId: string): Promise<SrsCard> {
  const existing = await getCard(wordId);
  if (existing) return existing;
  const fresh: SrsCard = { wordId, card: createEmptyCard() };
  await dbSet(STORE, wordId, fresh);
  return fresh;
}

export async function review(wordId: string, grade: ReviewGrade): Promise<SrsCard> {
  const current = await getOrCreateCard(wordId);
  const rating = GRADE_MAP[grade];
  const result = scheduler.next(current.card, new Date(), rating);
  const next: SrsCard = {
    wordId,
    card: result.card,
    lastGrade: grade,
    reviewedAt: isoNow(),
  };
  await dbSet(STORE, wordId, next);
  return next;
}

export async function dueCards(now: Date = new Date()): Promise<SrsCard[]> {
  const all = await dbAll<SrsCard>(STORE);
  return all
    .map((entry) => reviveCard(entry.value))
    .filter((c): c is SrsCard => Boolean(c))
    .filter((c) => c.card.due.getTime() <= now.getTime())
    .sort((a, b) => a.card.due.getTime() - b.card.due.getTime());
}

export async function allCards(): Promise<SrsCard[]> {
  const all = await dbAll<SrsCard>(STORE);
  return all.map((entry) => reviveCard(entry.value)).filter((c): c is SrsCard => Boolean(c));
}

export async function resetCard(wordId: string): Promise<void> {
  await dbDelete(STORE, wordId);
}

export interface SrsStats {
  total: number;
  newCount: number;
  learning: number;
  review: number;
  dueNow: number;
}

export async function stats(now: Date = new Date()): Promise<SrsStats> {
  const cards = await allCards();
  return cards.reduce(
    (acc, c) => {
      acc.total += 1;
      if (c.card.state === State.New) acc.newCount += 1;
      else if (c.card.state === State.Learning || c.card.state === State.Relearning) acc.learning += 1;
      else if (c.card.state === State.Review) acc.review += 1;
      if (c.card.due.getTime() <= now.getTime()) acc.dueNow += 1;
      return acc;
    },
    { total: 0, newCount: 0, learning: 0, review: 0, dueNow: 0 } as SrsStats,
  );
}
