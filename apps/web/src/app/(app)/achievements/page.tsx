'use client';

import { useMemo, useState } from 'react';
import { Lock } from 'lucide-react';
import {
  ACHIEVEMENTS,
  useProgression,
  type Achievement,
} from '@sinora-learn/core';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AchievementBadge } from '@/components/gamification';
import { cn } from '@/lib/utils';

type CategoryFilter = 'all' | Achievement['category'];

const FILTERS: Array<{ value: CategoryFilter; label: string }> = [
  { value: 'all', label: 'Tous' },
  { value: 'words', label: 'XP' },
  { value: 'meta', label: 'Niveaux' },
  { value: 'streak', label: 'Streak' },
  { value: 'dialogues', label: 'Dialogues' },
  { value: 'travel', label: 'Voyage' },
];

export default function AchievementsPage() {
  const unlocked = useProgression((s) => s.unlockedAchievements);
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const visible = useMemo(() => {
    const base = filter === 'all'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === filter);
    return base.filter((a) => !a.hidden || unlocked.includes(a.id));
  }, [filter, unlocked]);

  const total = ACHIEVEMENTS.filter((a) => !a.hidden || unlocked.includes(a.id)).length;
  const unlockedVisible = visible.filter((a) => unlocked.includes(a.id)).length;

  return (
    <div className="pt-[calc(var(--safe-top)+1.5rem)] md:pt-10">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-foreground md:text-4xl">Medailles</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {unlocked.length} / {total} debloquees. Continue, certaines sont cachees.
        </p>
      </header>

      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const count = f.value === 'all'
            ? ACHIEVEMENTS.filter((a) => !a.hidden || unlocked.includes(a.id)).length
            : ACHIEVEMENTS.filter(
                (a) => a.category === f.value && (!a.hidden || unlocked.includes(a.id)),
              ).length;
          if (count === 0) return null;
          const active = filter === f.value;
          return (
            <Button
              key={f.value}
              size="sm"
              variant={active ? 'default' : 'outline'}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
              <span className="ml-1 text-xs opacity-70">{count}</span>
            </Button>
          );
        })}
      </div>

      <p className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">
        {unlockedVisible} / {visible.length} dans cette categorie
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {visible.map((a) => {
          const isUnlocked = unlocked.includes(a.id);
          return (
            <Card
              key={a.id}
              className={cn(
                'p-4',
                isUnlocked ? 'border-primary/30 bg-primary/5' : 'opacity-80',
              )}
            >
              <div className="flex items-start gap-3">
                <AchievementBadge achievement={a} unlocked={isUnlocked} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-semibold text-foreground">
                      {a.title}
                    </h3>
                    {!isUnlocked && (
                      <Lock size={11} className="text-muted-foreground" aria-hidden />
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {a.description}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-primary">
                    +{a.xpReward} XP
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
