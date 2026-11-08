'use client';

import Link from 'next/link';
import { Check, Clock, Users } from 'lucide-react';
import { useProgression } from '@sinora-learn/core';
import { DIALOGUES } from '@sinora-learn/content';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AppIcon, type IconName } from '@/components/ui/app-icon';
import { cn } from '@/lib/utils';

const TONE_BG: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-accent',
  success: 'bg-success/15 text-success',
  muted: 'bg-muted text-foreground',
};

export default function DialoguesPage() {
  const completed = useProgression((s) => s.completedDialogues);

  return (
    <div className="pt-[calc(var(--safe-top)+1.5rem)] md:pt-10">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-foreground md:text-4xl">Scénarios</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Des petites scènes pour t&apos;entraîner à vraiment parler.
        </p>
        <div className="mt-3">
          <Link href="/characters">
            <Button size="sm" variant="outline">
              <Users size={14} className="mr-1.5" />
              Voir les personnages
            </Button>
          </Link>
        </div>
      </header>

      <div className="grid gap-3 md:grid-cols-2">
        {DIALOGUES.map((d) => {
          const done = completed.includes(d.id);
          return (
            <Link key={d.id} href={`/dialogues/${d.slug}`} className="block">
              <Card className="h-full p-5 transition-colors hover:bg-muted/40">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'flex h-9 w-9 flex-none items-center justify-center rounded-lg',
                          TONE_BG[d.tone] ?? TONE_BG.muted,
                        )}
                      >
                        <AppIcon name={d.icon as IconName} size={18} />
                      </span>
                      <Badge variant="outline">
                        <Clock size={12} className="mr-1" /> {d.estimatedMinutes} min
                      </Badge>
                    </div>
                    <p className="mt-2 break-words text-lg font-bold leading-tight text-foreground">
                      {d.title}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{d.subtitle}</p>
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
