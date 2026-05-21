'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { useProgression } from '@sinora-learn/core';
import { LESSONS } from '@sinora-learn/content';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AppIcon, type IconName } from '@/components/ui/app-icon';
import { cn } from '@/lib/utils';

const TONE_BG: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-accent',
  success: 'bg-success/15 text-success',
  muted: 'bg-muted text-foreground',
};

export default function LessonsPage() {
  const completed = useProgression((s) => s.completedLessons);

  return (
    <div className="pt-[calc(var(--safe-top)+1.5rem)] md:pt-10">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-foreground md:text-4xl">Leçons</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Phrases utiles, regroupées par contexte de voyage.
        </p>
      </header>

      <div className="grid gap-3 md:grid-cols-2">
        {LESSONS.map((l) => {
          const done = completed.includes(l.id);
          return (
            <Link key={l.id} href={`/lessons/${l.slug}`} className="block">
              <Card className="h-full p-5 transition-colors hover:bg-muted/40">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'flex h-9 w-9 flex-none items-center justify-center rounded-lg',
                          TONE_BG[l.tone] ?? TONE_BG.muted,
                        )}
                      >
                        <AppIcon name={l.icon as IconName} size={18} />
                      </span>
                      <Badge variant="outline">
                        {l.wordIds.length} mots · {l.xpReward} XP
                      </Badge>
                    </div>
                    <p className="mt-2 break-words text-lg font-bold leading-tight text-foreground">
                      {l.title}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{l.subtitle}</p>
                  </div>
                  {done && (
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-success/15">
                      <Check size={16} className="text-success" />
                    </span>
                  )}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
