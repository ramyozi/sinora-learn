'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Flame, Sparkles, Check, PenLine, Trophy, Route, MapPin } from 'lucide-react';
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
import { AppIcon, type IconName } from '@/components/ui/app-icon';
import { RiveMascotte } from '@/components/rive/RiveMascotte';
import { AchievementBadge, DailyQuestCard } from '@/components/gamification';
import { Hero, SceneCover, EditorialSection } from '@/components/visual';
import { cityTone } from '@/lib/city-palette';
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
  const featuredDialogue =
    DIALOGUES.find((d) => !completedDialogues.includes(d.id)) ?? DIALOGUES[0];
  const remainingLessons = LESSONS.filter((l) => l.id !== nextLesson?.id);

  return (
    <div
      className={cn(
        'pt-[calc(var(--safe-top)+0.5rem)] md:pt-6',
        compact && 'pt-[calc(var(--safe-top)+0.25rem)] md:pt-3',
      )}
    >
      {/* Hero : remplace XP card + greeting separes */}
      <Hero
        eyebrow={greeting}
        title={name ? name : '你好'}
        subtitle={
          streak > 0
            ? `Niveau ${lvl.level}. Streak de ${streak} jour${streak > 1 ? 's' : ''}. Continue.`
            : `Niveau ${lvl.level}. Lance ton premier streak aujourd'hui.`
        }
        tone="primary"
        slot={<RiveMascotte mood={streak >= 3 ? 'happy' : 'idle'} size={88} withShadow={false} />}
        compact={compact}
      >
        <div className="mt-2 flex items-center gap-3">
          <Badge variant="solid" className="!bg-primary-foreground/15 !text-primary-foreground">
            <Flame size={12} aria-hidden /> {streak} j
          </Badge>
          <span className="text-xs text-primary-foreground/85">{xp} XP cumules</span>
        </div>
        <div className="mt-3 max-w-md">
          <Progress
            value={lvl.intoLevel}
            max={lvl.needed}
            tone="accent"
            className="!bg-primary-foreground/20"
          />
          <p className="mt-1.5 text-[11px] text-primary-foreground/85">
            {lvl.needed - lvl.intoLevel} XP avant le niveau {lvl.level + 1}
          </p>
        </div>
      </Hero>

      {/* Featured scene : 1 grosse card immersive + ligne d'action chips */}
      <EditorialSection
        eyebrow="A faire maintenant"
        title="Ton prochain pas"
        intro="On a prepare la suite logique. Tu peux ouvrir une scene immersive ou attaquer une action rapide."
        variant="narrative"
        className="mt-8"
      >
        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          {featuredDialogue ? (
            <SceneCover
              eyebrow="Scenario immersif"
              title={featuredDialogue.title}
              subtitle={featuredDialogue.subtitle}
              tone={cityTone(featuredDialogue.city ?? null)}
              meta={
                <>
                  <span>{featuredDialogue.estimatedMinutes} min</span>
                  {featuredDialogue.city && (
                    <>
                      <span aria-hidden>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={11} /> {featuredDialogue.city}
                      </span>
                    </>
                  )}
                </>
              }
              href={`/dialogues/${featuredDialogue.slug}`}
            />
          ) : null}

          <div className="flex flex-col gap-3">
            {due > 0 && (
              <ActionChip
                href="/review"
                accent="success"
                icon={<Sparkles size={14} />}
                title={`${due} carte${due > 1 ? 's' : ''} a revoir`}
                eyebrow="Revisions"
              />
            )}
            {nextLesson && (
              <ActionChip
                href={`/lessons/${nextLesson.slug}`}
                accent={(nextLesson.tone as 'primary' | 'accent' | 'success' | 'muted')}
                icon={<AppIcon name={nextLesson.icon as IconName} size={14} />}
                title={nextLesson.title}
                eyebrow="Lecon recommandee"
              />
            )}
            <ActionChip
              href="/learn/writing"
              accent="primary"
              icon={<PenLine size={14} />}
              title="Tracer un caractere"
              eyebrow="Ecriture"
            />
            <ActionChip
              href="/paths"
              accent="accent"
              icon={<Route size={14} />}
              title="Reprendre un parcours"
              eyebrow="Parcours"
            />
          </div>
        </div>
      </EditorialSection>

      {/* Quetes du jour */}
      <EditorialSection
        eyebrow="Quetes du jour"
        title="Trois mini objectifs"
        action={
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            reset 00:00
          </span>
        }
        className="mt-8"
      >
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
      </EditorialSection>

      {recentAchievements.length > 0 && (
        <EditorialSection
          eyebrow="Vitrine"
          title="Dernieres medailles"
          action={
            <Link
              href="/achievements"
              className="text-xs font-semibold text-primary hover:underline"
            >
              voir tout
            </Link>
          }
          className="mt-8"
        >
          <Card className="bg-gradient-to-br from-card to-muted/40 p-5">
            <div className="flex items-center gap-5">
              {recentAchievements.map((a) => (
                <div key={a.id} className="flex flex-col items-center gap-1">
                  <AchievementBadge achievement={a} unlocked size="lg" />
                  <span className="line-clamp-1 max-w-[90px] text-center text-[10px] text-muted-foreground">
                    {a.title}
                  </span>
                </div>
              ))}
              <div className="ml-auto text-right">
                <Trophy size={16} className="ml-auto text-primary" />
                <p className="mt-1 text-xs font-semibold text-foreground">
                  {unlockedAchievements.length} / 25
                </p>
              </div>
            </div>
          </Card>
        </EditorialSection>
      )}

      {/* Cap journalier en bandeau plus compact */}
      <EditorialSection
        eyebrow="Cap journalier"
        title={goal ? `Cap ${goal} min` : 'Streak'}
        intro={
          streak === 0
            ? "Commence aujourd'hui pour lancer ton premier streak."
            : `${streak} jour${streak > 1 ? 's' : ''} consecutif${streak > 1 ? 's' : ''}.`
        }
        className="mt-8"
      >
        <div className="flex gap-1.5">
          {[...Array(7)].map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-3 flex-1 rounded-pill transition-colors',
                i < Math.min(streak, 7)
                  ? 'bg-gradient-to-r from-primary to-primary/70'
                  : 'bg-muted',
              )}
            />
          ))}
        </div>
      </EditorialSection>

      {/* Toutes les lecons : layout mixte */}
      <EditorialSection
        eyebrow="Bibliotheque"
        title="Toutes les lecons"
        action={
          <Link href="/lessons" className="text-xs font-semibold text-primary hover:underline">
            voir tout
          </Link>
        }
        className="mt-8"
      >
        <div
          className={cn(
            'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4',
            compact && 'gap-2 sm:grid-cols-4 lg:grid-cols-6',
          )}
        >
          {remainingLessons.map((l) => {
            const done = completedLessons.includes(l.id);
            return (
              <Link key={l.id} href={`/lessons/${l.slug}`} className="block">
                <Card className="group h-full overflow-hidden p-0 transition-shadow hover:shadow-md">
                  <span
                    className={cn(
                      'flex h-14 w-full items-center justify-center',
                      TONE_BG[l.tone] ?? TONE_BG.muted,
                    )}
                  >
                    <AppIcon name={l.icon as IconName} size={22} />
                  </span>
                  <div className="flex h-full flex-col justify-between gap-2 p-3">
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
      </EditorialSection>
    </div>
  );
}

/**
 * ActionChip : petite card horizontale compact pour actions secondaires.
 * Casse le pattern grosse ActionCard par un ratio different.
 */
function ActionChip({
  href,
  accent,
  icon,
  eyebrow,
  title,
}: {
  href: string;
  accent: 'primary' | 'accent' | 'success' | 'muted';
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
}) {
  return (
    <Link href={href} className="block">
      <Card className="flex items-center gap-3 p-3 transition-colors hover:bg-muted/40">
        <span
          className={cn(
            'flex h-9 w-9 flex-none items-center justify-center rounded-md',
            TONE_BG[accent] ?? TONE_BG.muted,
          )}
        >
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {eyebrow}
          </p>
          <p className="break-words text-sm font-semibold text-foreground">{title}</p>
        </div>
        <ArrowRight size={14} className="flex-none text-muted-foreground" aria-hidden />
      </Card>
    </Link>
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

function questCurrent(quest: DailyQuest, ctx: QuestContext): number {
  switch (quest.kind) {
    case 'completeLessonCount':
      return ctx.dailyLessonsCount;
    case 'completeDialogueCount':
      return ctx.dailyDialoguesCount;
    case 'maintainStreak':
      return ctx.lastActiveDay === ctx.today ? 1 : 0;
    case 'reachLevel':
      return ctx.dailyLessonsCount + ctx.dailyDialoguesCount > 0 ? 1 : 0;
  }
}
