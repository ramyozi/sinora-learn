'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';

export type SceneCoverTone = 'primary' | 'accent' | 'jade' | 'gold' | 'ink' | 'cinnabar';

const TONE_BG: Record<SceneCoverTone, string> = {
  primary:
    'bg-[linear-gradient(120deg,hsl(12_80%_55%)_0%,hsl(12_65%_42%)_60%,hsl(12_55%_30%)_100%)]',
  accent:
    'bg-[linear-gradient(120deg,hsl(158_55%_42%)_0%,hsl(158_50%_30%)_60%,hsl(158_45%_20%)_100%)]',
  jade:
    'bg-[linear-gradient(120deg,hsl(158_45%_38%)_0%,hsl(158_50%_22%)_55%,hsl(40_8%_12%)_100%)]',
  gold:
    'bg-[linear-gradient(120deg,hsl(40_80%_55%)_0%,hsl(28_65%_42%)_55%,hsl(14_55%_25%)_100%)]',
  ink:
    'bg-[linear-gradient(135deg,hsl(40_14%_22%)_0%,hsl(40_12%_14%)_55%,hsl(40_10%_8%)_100%)]',
  cinnabar:
    'bg-[linear-gradient(120deg,hsl(8_75%_55%)_0%,hsl(8_70%_38%)_55%,hsl(8_60%_22%)_100%)]',
};

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: SceneCoverTone;
  /** Slot droit, typiquement un portrait. */
  portrait?: ReactNode;
  /** Petite ligne de meta (duree, ville, etc.). */
  meta?: ReactNode;
  href?: string;
  /** Variante visuelle. immersive : grand, asymetrique avec shapes. compact : plus dense, hauteur reduite. */
  variant?: 'immersive' | 'compact';
  className?: string;
}

/**
 * SceneCover : card immersive pour preview de scenario ou lecon vedette.
 *
 * Sortie typique : titre large, sous-titre, gradient lourd, portrait
 * en bas a droite. Layout asymetrique, suppression de la "card flat"
 * generique.
 */
export function SceneCover({
  eyebrow,
  title,
  subtitle,
  tone = 'primary',
  portrait,
  meta,
  href,
  variant = 'immersive',
  className,
}: Props) {
  const isImmersive = variant === 'immersive';
  const inner = (
    <motion.div
      whileHover={href ? { scale: 1.01 } : undefined}
      transition={{ duration: 0.18 }}
      className={cn(
        'relative isolate overflow-hidden rounded-3xl text-primary-foreground shadow-lg ring-1 ring-black/5',
        TONE_BG[tone],
        isImmersive ? 'min-h-[180px] p-6 md:min-h-[220px] md:p-8' : 'min-h-[120px] p-5',
        className,
      )}
    >
      {/* Decorations */}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute rounded-full bg-white/10 blur-2xl',
          isImmersive ? '-right-10 -top-10 h-40 w-40' : '-right-8 -top-8 h-24 w-24',
        )}
      />
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute rounded-full bg-black/20 blur-3xl',
          isImmersive ? 'bottom-0 left-0 h-32 w-44' : 'bottom-0 left-0 h-16 w-24',
        )}
      />
      {/* Pattern subtil : un grand caractere chinois transparent en arriere-plan */}
      {isImmersive && (
        <span
          aria-hidden
          className="display-text pointer-events-none absolute -bottom-10 right-4 select-none text-[180px] font-bold leading-none text-white/[0.07] md:text-[220px]"
        >
          {title.charAt(0)}
        </span>
      )}

      <div className="relative flex h-full items-end justify-between gap-4">
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-foreground/80">
              {eyebrow}
            </span>
          )}
          <h3
            className={cn(
              'display-text mt-1 break-words font-bold leading-tight',
              isImmersive ? 'text-2xl md:text-3xl' : 'text-lg',
            )}
          >
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1 max-w-prose text-sm text-primary-foreground/85">{subtitle}</p>
          )}
          {meta && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-primary-foreground/85">
              {meta}
            </div>
          )}
        </div>
        {portrait && (
          <div className={cn('flex-none', isImmersive ? 'self-end' : 'self-center')}>
            {portrait}
          </div>
        )}
        {href && !portrait && (
          <ArrowRight size={18} className="flex-none self-center text-primary-foreground/85" />
        )}
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {inner}
      </Link>
    );
  }
  return inner;
}
