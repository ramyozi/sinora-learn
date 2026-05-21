'use client';

/**
 * AudioSettings : panneau de réglages TTS dans /profile.
 *
 *  - Test audio (déclenche un mot en zh)
 *  - Choix de vitesse par défaut (normal / slow), persisté en localStorage
 *  - Affichage du moteur audio utilisé pour le dernier test
 */

import { useEffect, useState } from 'react';
import { Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useTTS } from './TTSProvider';

const RATE_KEY = 'sinora-learn-tts-rate';

export function AudioSettings() {
  const { play, state, engineUsed, error } = useTTS();
  const [rate, setRate] = useState<'normal' | 'slow'>('normal');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem(RATE_KEY) : null;
    if (stored === 'normal' || stored === 'slow') setRate(stored);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(RATE_KEY, rate);
  }, [rate, hydrated]);

  const engineLabel =
    engineUsed === 'web-speech'
      ? 'Voix navigateur'
      : engineUsed === 'remote-audio'
        ? 'Voix serveur'
        : null;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm font-medium text-foreground">Vitesse par défaut</p>
        <p className="text-xs text-muted-foreground">
          Le mode lent ralentit toutes les lectures et facilite l&apos;imitation.
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2 rounded-lg bg-muted p-1">
          {(['normal', 'slow'] as const).map((opt) => {
            const active = rate === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setRate(opt)}
                aria-pressed={active}
                className={cn(
                  'rounded-md py-2 text-sm font-semibold transition-colors',
                  active
                    ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {opt === 'normal' ? 'Normale' : 'Lente'}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-foreground">Tester la prononciation</p>
        <p className="text-xs text-muted-foreground">
          Joue « 你好 » pour vérifier que l&apos;audio fonctionne.
        </p>
        <Button
          variant="outline"
          onClick={() => void play('你好', { rate })}
          disabled={state === 'playing'}
          className="mt-2"
        >
          <Headphones size={16} />
          {state === 'playing' ? 'Lecture…' : 'Tester'}
        </Button>
      </div>

      {engineLabel && (
        <p className="text-xs text-muted-foreground">
          Moteur utilisé pour la dernière lecture : <span className="font-medium">{engineLabel}</span>
        </p>
      )}
      {state === 'error' && error && (
        <p className="text-xs text-destructive">Erreur : {error}</p>
      )}
    </div>
  );
}

export function getDefaultTTSRate(): 'normal' | 'slow' {
  if (typeof window === 'undefined') return 'normal';
  const stored = localStorage.getItem(RATE_KEY);
  return stored === 'slow' ? 'slow' : 'normal';
}
