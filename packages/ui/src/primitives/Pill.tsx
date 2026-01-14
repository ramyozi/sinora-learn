import type { ReactNode } from 'react';
import { cn } from '../cn';

type Tone = 'neutral' | 'brand' | 'jade' | 'gold' | 'ink';

const tones: Record<Tone, string> = {
  neutral: 'bg-ink-100 text-ink-700',
  brand: 'bg-brand-100 text-brand-700',
  jade: 'bg-jade-100 text-jade-700',
  gold: 'bg-gold-100 text-gold-700',
  ink: 'bg-ink-800 text-white',
};

interface PillProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  icon?: ReactNode;
}

export function Pill({ children, tone = 'neutral', className, icon }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-semibold',
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
