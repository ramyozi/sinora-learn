'use client';

import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Slot droit pour CTA, lien, action. */
  action?: ReactNode;
  variant?: 'default' | 'centered' | 'narrative';
  children: ReactNode;
  className?: string;
}

/**
 * Section editoriale : titre + intro + slot enfants.
 * Casse le pattern "grid de cards" en proposant des compositions varies.
 *
 * Variantes :
 *  - default : titre a gauche, action a droite
 *  - centered : titre centre, intro courte
 *  - narrative : titre serif decoratif + intro generouse en max-w-prose
 */
export function EditorialSection({
  eyebrow,
  title,
  intro,
  action,
  variant = 'default',
  children,
  className,
}: Props) {
  return (
    <section className={cn('flex flex-col', className)}>
      <header
        className={cn(
          'mb-4 flex gap-3',
          variant === 'centered' && 'flex-col items-center text-center',
          variant === 'default' && 'flex-row items-end justify-between',
          variant === 'narrative' && 'flex-col',
        )}
      >
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
              {eyebrow}
            </span>
          )}
          <h2
            className={cn(
              'display-text mt-1 break-words font-bold text-foreground',
              variant === 'narrative' ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl',
            )}
          >
            {title}
          </h2>
          {intro && (
            <p
              className={cn(
                'mt-2 text-sm text-muted-foreground',
                variant === 'narrative' && 'max-w-prose text-base leading-relaxed',
                variant === 'centered' && 'max-w-md',
              )}
            >
              {intro}
            </p>
          )}
        </div>
        {action && variant === 'default' && <div className="flex-none self-center">{action}</div>}
      </header>
      <div>{children}</div>
    </section>
  );
}
