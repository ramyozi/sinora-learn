'use client';

import Link from 'next/link';
import { ArrowRight, Clock, Route } from 'lucide-react';
import { PATHS, type LearningPath } from '@sinora-learn/content';
import { useProgression } from '@sinora-learn/core';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const TONE_BG: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-accent',
  success: 'bg-success/15 text-success',
  muted: 'bg-muted text-foreground',
};

export default function PathsPage() {
  const completedLessons = useProgression((s) => s.completedLessons);
  const completedDialogues = useProgression((s) => s.completedDialogues);

  return (
    <div className="pt-[calc(var(--safe-top)+1.5rem)] md:pt-10">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-foreground md:text-4xl">Parcours</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Des chemins curates qui agencent lecons et dialogues dans un ordre cible.
        </p>
      </header>

      <div className="flex flex-col gap-3">
        {PATHS.map((p) => {
          const stats = computeProgress(p, completedLessons, completedDialogues);
          return (
            <Link key={p.id} href={`/paths/${p.slug}`} className="block">
              <Card className={cn('p-5 transition-colors hover:bg-muted/40')}>
                <div className="flex items-start gap-4">
                  <span
                    className={cn(
                      'flex h-12 w-12 flex-none items-center justify-center rounded-xl',
                      TONE_BG[p.tone] ?? TONE_BG.muted,
                    )}
                  >
                    <Route size={20} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="break-words text-lg font-bold leading-tight text-foreground">
                        {p.title}
                      </h2>
                      <Badge variant="outline">
                        <Clock size={12} className="mr-1" /> {p.estimatedHours}h
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{p.subtitle}</p>
                    <div className="mt-3">
                      <Progress
                        value={stats.completed}
                        max={Math.max(stats.total, 1)}
                        tone={p.tone === 'muted' ? 'primary' : (p.tone as 'primary' | 'accent' | 'success')}
                      />
                      <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                        {stats.completed} / {stats.total} unites
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={18} className="mt-1 flex-none text-muted-foreground" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function computeProgress(
  path: LearningPath,
  completedLessons: string[],
  completedDialogues: string[],
): { completed: number; total: number } {
  let completed = 0;
  let total = 0;
  for (const ch of path.chapters) {
    for (const u of ch.units) {
      if (u.kind === 'milestone') continue;
      total += 1;
      if (u.kind === 'lesson' && completedLessons.includes(u.lessonId)) completed += 1;
      if (u.kind === 'dialogue' && completedDialogues.includes(u.dialogueId)) completed += 1;
    }
  }
  return { completed, total };
}
