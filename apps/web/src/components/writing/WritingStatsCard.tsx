'use client';

import { Award, Brain, Star, Target } from 'lucide-react';
import type { ExtendedWritingStats } from '@sinora-learn/core';

import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface Props {
  stats: ExtendedWritingStats;
  className?: string;
}

export function WritingStatsCard({ stats, className }: Props) {
  return (
    <Card className={cn('p-4', className)}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Stats ecriture
        </h2>
        <span className="text-[10px] text-muted-foreground">
          {stats.totalReviews} review{stats.totalReviews > 1 ? 's' : ''} totales
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatCell
          icon={<Brain size={14} />}
          label="Travailles"
          value={stats.total}
          tone="muted"
        />
        <StatCell
          icon={<Award size={14} />}
          label="Maitrises"
          value={stats.mastered}
          tone="success"
        />
        <StatCell
          icon={<Target size={14} />}
          label="A renforcer"
          value={stats.weak}
          tone="warning"
        />
        <StatCell
          icon={<Star size={14} />}
          label="Score moyen"
          value={stats.averageScore ?? 0}
          tone="primary"
        />
      </div>
    </Card>
  );
}

type Tone = 'muted' | 'success' | 'warning' | 'primary';

const TONE_BG: Record<Tone, string> = {
  muted: 'bg-muted text-foreground',
  success: 'bg-success/15 text-success',
  warning: 'bg-primary/10 text-primary',
  primary: 'bg-primary/10 text-primary',
};

function StatCell({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  tone: Tone;
}) {
  return (
    <div className="flex items-center gap-2 rounded-md bg-card/60 p-2">
      <span
        className={cn(
          'flex h-7 w-7 flex-none items-center justify-center rounded-md',
          TONE_BG[tone],
        )}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="display-text text-lg font-bold leading-none text-foreground">{value}</p>
        <p className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
      </div>
    </div>
  );
}
