'use client';

import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AppIcon, type IconName } from '@/components/ui/app-icon';

interface ChoiceCardProps {
  iconName: IconName;
  title: string;
  description?: string;
  selected?: boolean;
  onClick: () => void;
  trailing?: ReactNode;
}

export function ChoiceCard({
  iconName,
  title,
  description,
  selected,
  onClick,
  trailing,
}: ChoiceCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'flex w-full items-center gap-4 rounded-card border border-border bg-card p-4 text-left transition-all',
        'shadow-sm hover:border-border hover:bg-muted/50',
        selected && 'border-primary bg-primary/5 ring-2 ring-primary/40 ring-offset-1 ring-offset-background',
      )}
    >
      <span
        className={cn(
          'flex h-11 w-11 flex-none items-center justify-center rounded-lg transition-colors',
          selected ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground',
        )}
      >
        <AppIcon name={iconName} size={20} strokeWidth={selected ? 2.2 : 1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            'block break-words font-semibold leading-tight',
            selected ? 'text-foreground' : 'text-foreground',
          )}
        >
          {title}
        </span>
        {description && (
          <span className="mt-0.5 block break-words text-sm text-muted-foreground">
            {description}
          </span>
        )}
      </span>
      {trailing}
      {selected && !trailing && (
        <Check size={18} className="text-primary" aria-hidden />
      )}
    </button>
  );
}
