'use client';

/**
 * HanziText : rend du texte chinois cliquable pour déclencher la lecture audio.
 *
 * - Hover discret (souligné en primary)
 * - Focus accessible (anneau Tailwind)
 * - Pendant lecture, le texte est surligné en accent
 * - Si vide ou non-string, rend rien (defensive)
 */

import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useTTS } from './TTSProvider';

interface HanziTextProps {
  text: string;
  children?: ReactNode;
  className?: string;
  /** Vitesse pour cette occurrence (override global). */
  slow?: boolean;
  /** Désactive l'effet cliquable (rendu inline). */
  inert?: boolean;
  style?: CSSProperties;
  /** Tag rendu — défaut span. */
  as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3';
}

export function HanziText({
  text,
  children,
  className,
  slow,
  inert,
  style,
  as: As = 'span',
}: HanziTextProps) {
  const { play, currentText, isPlaying } = useTTS();
  const active = isPlaying && currentText === text;

  if (inert) {
    return (
      <As className={cn('hanzi-text', className)} style={style}>
        {children ?? text}
      </As>
    );
  }

  return (
    <As
      role="button"
      tabIndex={0}
      onClick={() => {
        if (text) void play(text, { rate: slow ? 'slow' : 'normal' });
      }}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && text) {
          e.preventDefault();
          void play(text, { rate: slow ? 'slow' : 'normal' });
        }
      }}
      aria-label={`Écouter ${text}`}
      className={cn(
        'hanzi-text cursor-pointer rounded transition-colors',
        'hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
        active && 'text-accent',
        className,
      )}
      style={style}
    >
      {children ?? text}
    </As>
  );
}
