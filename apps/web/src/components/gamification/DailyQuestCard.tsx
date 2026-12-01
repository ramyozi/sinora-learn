'use client';

import { Check } from 'lucide-react';
import type { DailyQuest } from '@sinora-learn/core';

import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface Props {
  quest: DailyQuest;
  current: number;
  className?: string;
}

export function DailyQuestCard({ quest, current, className }: Props) {
  const ratio = Math.min(current / Math.max(quest.target, 1), 1);
  const done = current >= quest.target;

  return (
    <Card className={cn('p-4', done && 'border-success/40 bg-success/5', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">{quest.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{quest.description}</p>
        </div>
        <span
          className={cn(
            'flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-semibold',
            done ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground',
          )}
        >
          {done ? <Check size={14} /> : `${current}/${quest.target}`}
        </span>
      </div>
      <div className="mt-3">
        <Progress value={Math.round(ratio * 100)} max={100} tone={done ? 'success' : 'primary'} />
      </div>
      <p className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">
        Recompense : {quest.xpReward} XP
      </p>
    </Card>
  );
}
