'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

import { cn } from '@/lib/utils';

type Tone = 'primary' | 'accent' | 'jade' | 'gold' | 'ink';

const TONE_BG: Record<Tone, string> = {
  primary:
    'bg-[radial-gradient(circle_at_25%_15%,hsl(12_85%_60%/0.85)_0%,hsl(12_75%_42%/0.95)_55%,hsl(12_60%_28%)_100%)]',
  accent:
    'bg-[radial-gradient(circle_at_75%_18%,hsl(158_60%_45%/0.85)_0%,hsl(158_55%_32%/0.95)_55%,hsl(158_40%_20%)_100%)]',
  jade:
    'bg-[linear-gradient(140deg,hsl(158_50%_28%)_0%,hsl(158_40%_18%)_60%,hsl(40_8%_12%)_100%)]',
  gold:
    'bg-[linear-gradient(135deg,hsl(40_85%_55%/0.95)_0%,hsl(28_70%_40%)_55%,hsl(14_55%_25%)_100%)]',
  ink:
    'bg-[linear-gradient(160deg,hsl(40_14%_18%)_0%,hsl(40_10%_12%)_60%,hsl(40_10%_6%)_100%)]',
};

interface Props {
  eyebrow?: string;
  title: string | ReactNode;
  subtitle?: string;
  tone?: Tone;
  /** Side slot a droite : portrait / illustration / mascotte. */
  slot?: ReactNode;
  /** Bouton ou lien d'action principale. */
  cta?: ReactNode;
  /** Reduit la hauteur du hero. */
  compact?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * Hero immersif : grand bloc d'entree avec gradient lourd, layout
 * asymetrique. Sert d'identite visuelle a chaque page principale.
 *
 * Le shape decoratif en haut a droite donne du mouvement.
 */
export function Hero({
  eyebrow,
  title,
  subtitle,
  tone = 'primary',
  slot,
  cta,
  compact = false,
  className,
  children,
}: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: 'easeOut' }}
      className={cn(
        'relative isolate overflow-hidden rounded-3xl text-primary-foreground shadow-lg ring-1 ring-black/5',
        TONE_BG[tone],
        compact ? 'p-5 md:p-6' : 'p-6 md:p-9',
        className,
      )}
    >
      {/* Shape decoratif coin haut droit */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-2xl"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-32 w-48 rounded-full bg-black/15 blur-3xl"
      />

      <div className="relative grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-col gap-3">
          {eyebrow && (
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-foreground/85">
              {eyebrow}
            </span>
          )}
          <h1
            className={cn(
              'display-text font-bold leading-tight text-primary-foreground',
              compact ? 'text-2xl md:text-3xl' : 'text-3xl md:text-5xl',
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="max-w-prose text-sm text-primary-foreground/90 md:text-base">
              {subtitle}
            </p>
          )}
          {children}
          {cta && <div className="mt-2 flex gap-2">{cta}</div>}
        </div>
        {slot && <div className="flex-none">{slot}</div>}
      </div>
    </motion.section>
  );
}
