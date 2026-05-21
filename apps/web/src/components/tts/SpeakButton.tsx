'use client';

/**
 * SpeakButton : bouton cliquable qui lit un texte chinois.
 *
 * Reflète l'état du TTSProvider :
 *  - idle : icône volume
 *  - playing (sur ce texte) : icône volume animée
 *  - playing (sur un autre texte) : icône volume normale
 *  - error : badge erreur cliquable pour réessayer
 */

import { Loader2, Volume2, VolumeX } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useTTS } from './TTSProvider';

interface SpeakButtonProps extends Omit<ButtonProps, 'onClick'> {
  text: string;
  slow?: boolean;
  /** Label visible à côté de l'icône. */
  label?: string;
}

export function SpeakButton({
  text,
  slow,
  label,
  size = 'icon',
  variant = 'outline',
  className,
  'aria-label': ariaLabel,
  ...props
}: SpeakButtonProps) {
  const { play, state, currentText, error } = useTTS();
  const isThis = currentText === text;
  const isPlaying = state === 'playing' && isThis;
  const hasError = state === 'error' && isThis;

  const Icon = hasError ? VolumeX : isPlaying ? Loader2 : Volume2;

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      onClick={() => {
        if (text) void play(text, { rate: slow ? 'slow' : 'normal' });
      }}
      aria-label={ariaLabel ?? (label ? undefined : `Écouter ${text}`)}
      title={hasError ? error ?? 'Erreur audio' : undefined}
      className={cn(
        hasError && 'border-destructive/60 text-destructive',
        className,
      )}
      {...props}
    >
      <Icon size={16} className={cn(isPlaying && 'animate-spin')} aria-hidden />
      {label && <span className="ml-1.5">{label}</span>}
    </Button>
  );
}
