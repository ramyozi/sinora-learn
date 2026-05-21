'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  tone?: 'primary' | 'accent' | 'success';
}

const toneClasses = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  success: 'bg-success',
};

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ value, max = 100, tone = 'primary', className, ...props }, ref) => {
    const pct = Math.max(0, Math.min(100, (value / max) * 100));
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        className={cn('relative h-2.5 w-full overflow-hidden rounded-pill bg-muted', className)}
        {...props}
      >
        <div
          className={cn('h-full rounded-pill transition-all duration-500 ease-out', toneClasses[tone])}
          style={{ width: `${pct}%` }}
        />
      </div>
    );
  },
);
Progress.displayName = 'Progress';

export { Progress };
