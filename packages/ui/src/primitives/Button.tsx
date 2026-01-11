'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'jade' | 'gold';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-pill font-semibold ' +
  'transition-shadow active:shadow-none disabled:opacity-50 disabled:pointer-events-none ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-400';

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-500 text-white shadow-[0_10px_30px_-12px_rgba(232,70,42,0.55)] hover:bg-brand-600',
  secondary:
    'bg-white text-ink-800 ring-1 ring-ink-200 hover:bg-ink-50',
  ghost: 'text-ink-700 hover:bg-ink-100',
  jade: 'bg-jade-500 text-white shadow-[0_10px_30px_-12px_rgba(30,153,112,0.5)] hover:bg-jade-600',
  gold: 'bg-gold-400 text-ink-900 shadow-[0_10px_30px_-12px_rgba(240,138,7,0.55)] hover:bg-gold-500',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-base',
  lg: 'h-14 px-7 text-lg',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  block?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', leadingIcon, trailingIcon, block, className, children, ...props },
  ref,
) {
  const motionProps: HTMLMotionProps<'button'> = {
    whileTap: { scale: 0.97 },
    whileHover: { y: -1 },
    transition: { type: 'spring', stiffness: 380, damping: 22 },
  };

  return (
    <motion.button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], block && 'w-full', className)}
      {...motionProps}
      {...(props as HTMLMotionProps<'button'>)}
    >
      {leadingIcon && <span className="-ml-1 inline-flex">{leadingIcon}</span>}
      <span>{children}</span>
      {trailingIcon && <span className="-mr-1 inline-flex">{trailingIcon}</span>}
    </motion.button>
  );
});
