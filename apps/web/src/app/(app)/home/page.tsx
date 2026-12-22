'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Flame, Sparkles, Check, PenLine, Trophy, Route } from 'lucide-react';
import {
  stats as srsStats,
  useProfile,
  useProgression,
  levelFromXp,
  generateDailyQuests,
  ACHIEVEMENT_BY_ID,
  type DailyQuest,
} from '@sinora-learn/core';
import { LESSONS, DIALOGUES } from '@sinora-learn/content';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AppIcon } from '@/components/ui/app-icon';
import { RiveMascotte } from '@/components/rive/RiveMascotte';
import { HanziText } from '@/components/tts';
import { AchievementBadge, DailyQuestCard } from '@/components/gamification';
import { cn } from '@/lib/utils';

const TONE_BG: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-accent',
  success: 'bg-success/15 text-success',
  muted: 'bg-muted text-foreground',
};

export default function HomePage() {
  const name = useProfile((s) => s.displayName);
  const goal = useProfile((s) => s.dailyGoalMinutes);
  const createdAt = useProfile((s) => s.createdAt);
  const compact = useProfile((s) => s.compactMode);
  const {
    xp,
    level,
    streak,
    completedLessons,
    completedDialogues,
    unlockedAchievements,
    dailyLessonsCount,
    dailyDialoguesCount,
    lastActiveDay,
  } = useProgression();
  const [due, setDue] = useState<number>(0);

  const today = isoDay(new Date());
  const dailyQuests = useMemo(
    () => generateDailyQuests(today, createdAt ?? name ?? 'guest', 3),
    [today, createdAt, name],
  );
  const recentAchievements = unlockedAchievements
    .slice(-3)
    .reverse()
    .map((id) => ACHIEVEMENT_BY_ID[id])
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  useEffect(() => {
    let cancelled = false;
    srsStats().then((s) => {
      if (!cancelled) setDue(s.dueNow);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const lvl = levelFromXp(xp);
  const greeting = greetingFor(new Date());
  const nextLesson = LESSONS.find((l) => !completedLessons.includes(l.id)) ?? LESSONS[0];
  const featuredDialogue = DIALOGUES[0];

  return (
    <div
      className={cn(
        'pt-[calc(var(--safe-top)+1.5rem)] md:pt-10',
        compact && 'pt-[calc(var(--safe-top)+0.75rem)] md:pt-6',
      )}
    >
      <header className={cn('mb-6 flex items-end justify-between', compact && 'mb-3')}>
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-muted-foreground">{greeting}</span>
          {name ? (
            <h1 className="display-text break-words text-3xl font-bold text-foreground md:text-4xl">
              {name}
            </h1>
          ) : (
            <HanziText
              text="你好"
              as="h1"
              className="display-text text-3xl font-bold text-foreground md:text-4xl"
            />
          )}
        </div>
        <RiveMascotte mood={streak >= 3 ? 'happy' : 'idle'} size={72} withShadow={false} />
      </header>

      <Card className="overflow-hidden bg-gradient-to-br from-primary to-primary/70 text-primary-foreground">
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/80">
                Niveau {lvl.level}
              </span>
              <p className="display-text mt-1 text-3xl font-bold">{xp} XP</p>
            </div>
            <Badge variant="solid" className="!bg-primary-foreground/15 !text-primary-foreground">
              <Flame size={12} aria-hidden /> {streak} j
            </Badge>
          </div>
          <div className="mt-4">
            <Progress value={lvl.intoLevel} max={lvl.needed} tone="accent" className="!bg-primary-foreground/20" />
            <p className="mt-1.5 text-xs text-primary-foreground/85">
              {lvl.needed - lvl.intoLevel} XP avant le niveau {lvl.level + 1}
            </p>
          </div>
        </div>
      </Card>

      <section className={cn('mt-8', compact && 'mt-4')}>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          À faire maintenant
        </h2>

        <div className="grid gap-3 md:grid-cols-2">
          {due > 0 && (
            <Link href="/review" className="block">
              <ActionCard
                accent="success"
                icon={<Sparkles size={16} aria-hidden />}
                eyebrow="Révisions du jour"
                title={`${due} carte${due > 1 ? 's' : ''} à revoir`}
              />
            </Link>
          )}

          {nextLesson && (
            <Link href={`/lessons/${nextLesson.slug}`} className="block">
              <ActionCard
                accent={nextLesson.tone as 'primary' | 'accent' | 'success' | 'muted'}
                icon={<AppIcon name={nextLesson.icon as any} size={16} />}
                eyebrow="Leçon recommandée"
                title={nextLesson.title}
                subtitle={nextLesson.subtitle}
              />
            </Link>
          )}

          <Link href="/learn/writing" className="block">
            <ActionCard
              accent="primary"
              icon={<PenLine size={16} aria-hidden />}
              eyebrow="Écriture"
              title="Tracer les caractères"
              subtitle="HSK1, mode trace ou challenge"
            />
          </Link>

          <Link href="/paths" className="block">
            <ActionCard
              accent="accent"
              icon={<Route size={16} aria-hidden />}
              eyebrow="Parcours"
              title="Suivre un parcours"
              subtitle="Travail guide chapitre par chapitre"
            />
          </Link>

          {featuredDialogue && (
            <Link href={`/dialogues/${featuredDialogue.slug}`} className="block md:col-span-2">
              <ActionCard
                accent="muted"
                icon={<AppIcon name={featuredDialogue.icon as any} size={16} />}
                eyebrow="Scénario immersif"
                title={featuredDialogue.title}
                subtitle={featuredDialogue.subtitle}
              />
            </Link>
          )}
        </div>
      </section>

      <section className={cn('mt-8', compact && 'mt-4')}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Quetes du jour
          </h2>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            reset 00:00
          </span>
        </div>
        <div className="grid gap-2 md:grid-cols-3">
          {dailyQuests.map((q) => (
            <DailyQuestCard
              key={q.id}
              quest={q}
              current={questCurrent(q, {
                dailyLessonsCount,
                dailyDialoguesCount,
                streak,
                level,
                lastActiveDay,
                today,
              })}
            />
          ))}
        </div>
      </section>

      {recentAchievements.length > 0 && (
        <section className={cn('mt-8', compact && 'mt-4')}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Dernieres medailles
            </h2>
            <Link
              href="/achievements"
              className="text-xs font-semibold text-primary hover:underline"
            >
              voir tout
            </Link>
          </div>
          <Card className="p-4">
            <div className="flex items-center gap-4">
              {recentAchievements.map((a) => (
                <div key={a.id} className="flex flex-col items-center gap-1">
                  <AchievementBadge achievement={a} unlocked size="md" />
                  <span className="line-clamp-1 max-w-[80px] text-center text-[10px] text-muted-foreground">
                    {a.title}
                  </span>
                </div>
              ))}
              <div className="ml-auto text-right">
                <Trophy size={14} className="ml-auto text-primary" />
                <p className="mt-1 text-xs font-semibold text-foreground">
                  {unlockedAchievements.length} / 25
                </p>
              </div>
            </div>
          </Card>
        </section>
      )}

      <section className={cn('mt-8', compact && 'mt-4')}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Cap journalier
          </h2>
          {goal && <Badge variant="primary">{goal} min</Badge>}
        </div>
        <Card className="p-5">
          <p className="text-sm text-foreground">
            {streak === 0
              ? "Commence aujourd'hui pour lancer ton premier streak."
              : `Tu es sur un streak de ${streak} jour${streak > 1 ? 's' : ''}. Continue.`}
          </p>
          <div className="mt-3 flex gap-1">
            {[...Array(7)].map((_, i) => (
              <span
                key={i}
                className={cn(
                  'h-2 flex-1 rounded-pill',
                  i < Math.min(streak, 7) ? 'bg-primary' : 'bg-muted',
                )}
              />
            ))}
          </div>
        </Card>
      </section>

      <section className={cn('mt-8', compact && 'mt-4')}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Toutes les leçons
          </h2>
          <Link href="/lessons" className="text-xs font-semibold text-primary hover:underline">
            voir tout
          </Link>
        </div>
        <div
          className={cn(
            'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4',
            compact && 'gap-2 sm:grid-cols-4 lg:grid-cols-6',
          )}
        >
          {LESSONS.map((l) => {
            const done = completedLessons.includes(l.id);
            return (
              <Link key={l.id} href={`/lessons/${l.slug}`} className="block">
                <Card className="h-full p-4 transition-colors hover:bg-muted/40">
                  <div className="flex h-full flex-col justify-between gap-3">
                    <span
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-lg',
                        TONE_BG[l.tone] ?? TONE_BG.muted,
                      )}
                    >
                      <AppIcon name={l.icon as any} size={20} />
                    </span>
                    <div>
                      <p className="break-words text-sm font-bold leading-tight text-foreground">
                        {l.title}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                        {l.subtitle}
                      </p>
                    </div>
                    {done && (
                      <Check size={14} className="text-success" aria-label="complétée" />
                    )}
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function ActionCard({
  accent,
  icon,
  eyebrow,
  title,
  subtitle,
}: {
  accent: 'primary' | 'accent' | 'success' | 'muted';
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Card className="h-full p-5 transition-colors hover:bg-muted/40">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                'flex h-7 w-7 flex-none items-center justify-center rounded-md',
                TONE_BG[accent] ?? TONE_BG.muted,
              )}
            >
              {icon}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {eyebrow}
            </span>
          </div>
          <p className="mt-2 break-words text-base font-bold text-foreground">{title}</p>
          {subtitle && (
            <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <ArrowRight size={18} className="mt-1 flex-none text-muted-foreground" aria-hidden />
      </div>
    </Card>
  );
}

function greetingFor(d: Date): string {
  const h = d.getHours();
  if (h < 5) return 'Bonsoir';
  if (h < 12) return 'Bon matin';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

function isoDay(d: Date): string {
  return d.toISOString().slice(0, 10);
}

interface QuestContext {
  dailyLessonsCount: number;
  dailyDialoguesCount: number;
  streak: number;
  level: number;
  lastActiveDay: string | null;
  today: string;
}

/**
 * Calcule la progression actuelle d'une quete journaliere.
 * Note : reachLevel n'est pas trackee precisement (pas de baseline persistee).
 */
function questCurrent(quest: DailyQuest, ctx: QuestContext): number {
  switch (quest.kind) {
    case 'completeLessonCount':
      return ctx.dailyLessonsCount;
    case 'completeDialogueCount':
      return ctx.dailyDialoguesCount;
    case 'maintainStreak':
      return ctx.lastActiveDay === ctx.today ? 1 : 0;
    case 'reachLevel':
      // Heuristique : on considere accompli si une action aujourd'hui a apporte du XP.
      return ctx.dailyLessonsCount + ctx.dailyDialoguesCount > 0 ? 1 : 0;
  }
}
