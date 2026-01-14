'use client';

import { motion } from 'framer-motion';
import { cn } from '../cn';

interface ProgressBarProps {
  value: number;
  max?: number;
  tone?: 'brand' | 'jade' | 'gold';
  className?: string;
  showLabel?: boolean;
}

const toneClasses = {
  brand: 'bg-gradient-to-r from-brand-400 to-brand-600',
  jade: 'bg-gradient-to-r from-jade-400 to-jade-600',
  gold: 'bg-gradient-to-r from-gold-300 to-gold-500',
};

export function ProgressBar({
  value,
  max = 100,
  tone = 'brand',
  className,
  showLabel,
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={cn('w-full', className)}>
      <div className="h-3 w-full overflow-hidden rounded-pill bg-ink-100">
        <motion.div
          className={cn('h-full rounded-pill', toneClasses[tone])}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 22 }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-xs font-medium text-ink-500">
          {value} / {max}
        </p>
      )}
    </div>
  );
}
