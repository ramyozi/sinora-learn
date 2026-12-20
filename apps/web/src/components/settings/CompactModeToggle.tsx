'use client';

import { useProfile } from '@sinora-learn/core';
import { Maximize2, Minimize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Toggle compact mode : densite augmentee, animations reduites.
 */
export function CompactModeToggle() {
  const compactMode = useProfile((s) => s.compactMode);
  const setField = useProfile((s) => s.setField);

  return (
    <button
      type="button"
      onClick={() => void setField('compactMode', !compactMode)}
      aria-pressed={compactMode}
      className={cn(
        'flex w-full items-center justify-between rounded-lg border border-border bg-card p-3 transition-colors hover:bg-muted/40',
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            'flex h-9 w-9 items-center justify-center rounded-md',
            compactMode ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground',
          )}
        >
          {compactMode ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </span>
        <div className="text-left">
          <p className="text-sm font-semibold text-foreground">
            Mode compact {compactMode ? 'active' : 'desactive'}
          </p>
          <p className="text-xs text-muted-foreground">
            Densite des listes augmentee, animations reduites.
          </p>
        </div>
      </div>
      <span className="text-xs font-semibold text-primary">
        {compactMode ? 'on' : 'off'}
      </span>
    </button>
  );
}
