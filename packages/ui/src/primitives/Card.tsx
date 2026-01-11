'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../cn';

type Tone = 'paper' | 'brand' | 'jade' | 'gold' | 'ink';

const tones: Record<Tone, string> = {
  paper: 'bg-white text-ink-800 ring-1 ring-ink-200/70',
  brand: 'bg-gradient-to-br from-brand-500 to-brand-700 text-white',
  jade: 'bg-gradient-to-br from-jade-400 to-jade-600 text-white',
  gold: 'bg-gradient-to-br from-gold-300 to-gold-500 text-ink-900',
  ink: 'bg-gradient-to-br from-ink-800 to-ink-900 text-white',
};

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Tone;
  interactive?: boolean;
  padded?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { tone = 'paper', interactive, padded = true, className, children, ...props },
  ref,
) {
  const motionProps: HTMLMotionProps<'div'> = interactive
    ? {
        whileHover: { y: -2 },
        whileTap: { scale: 0.985 },
        transition: { type: 'spring', stiffness: 320, damping: 24 },
      }
    : {};

  return (
    <motion.div
      ref={ref}
      className={cn(
        'rounded-card shadow-[0_6px_24px_-8px_rgba(74,22,17,0.15)]',
        padded && 'p-5',
        tones[tone],
        interactive && 'cursor-pointer',
        className,
      )}
      {...motionProps}
      {...(props as HTMLMotionProps<'div'>)}
    >
      {children}
    </motion.div>
  );
});
