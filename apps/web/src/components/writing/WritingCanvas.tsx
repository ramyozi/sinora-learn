'use client';

/**
 * WritingCanvas : canvas tactile pour tracer un caractère chinois.
 *
 * S'appuie sur l'engine writing (`@sinora-learn/core`) qui encapsule
 * `hanzi-writer`. Trois modes :
 *
 *   - `study` : caractère affiché, animation des traits sur demande
 *   - `trace` : quiz guidé avec hint après faute
 *   - `challenge` : caractère caché, l'utilisateur écrit sans modèle
 *
 * Props :
 *   - `character` : le caractère à pratiquer
 *   - `mode` : mode initial
 *   - `onScore` : callback déclenché à la fin du quiz
 *   - `size` : largeur/hauteur en px du canvas (par défaut adaptatif)
 */

import { useEffect, useRef, useState } from 'react';
import { createEngine, type WritingEngineHandle, type WritingScoreSummary } from '@sinora-learn/core';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type WritingCanvasMode = 'study' | 'trace' | 'challenge';

interface WritingCanvasProps {
  character: string;
  mode?: WritingCanvasMode;
  size?: number;
  className?: string;
  onScore?: (summary: WritingScoreSummary) => void;
  onModeChange?: (mode: WritingCanvasMode) => void;
}

export function WritingCanvas({
  character,
  mode = 'study',
  size = 240,
  className,
  onScore,
  onModeChange,
}: WritingCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<WritingEngineHandle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function mount() {
      if (!containerRef.current) return;
      setLoading(true);
      setError(null);
      try {
        const engine = await createEngine(containerRef.current, character, {
          size,
          hidden: mode === 'challenge',
        });
        if (cancelled) {
          engine.destroy();
          return;
        }
        engineRef.current = engine;
        setLoading(false);

        if (mode === 'trace') {
          engine.quiz({
            onComplete: (s) => onScore?.(s),
          });
        }
      } catch (e) {
        if (cancelled) return;
        setError(
          e instanceof Error && e.message.includes('character data')
            ? `Caractère « ${character} » indisponible hors ligne.`
            : "Impossible de charger le module d'écriture.",
        );
        setLoading(false);
      }
    }

    void mount();

    return () => {
      cancelled = true;
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, [character, mode, size, onScore]);

  function startQuiz() {
    const engine = engineRef.current;
    if (!engine) return;
    onModeChange?.('trace');
    engine.quiz({ onComplete: (s) => onScore?.(s) });
  }

  function startChallenge() {
    const engine = engineRef.current;
    if (!engine) return;
    onModeChange?.('challenge');
    engine.hideCharacter();
    engine.quiz({ onComplete: (s) => onScore?.(s) });
  }

  function replay() {
    engineRef.current?.animate();
  }

  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <div className="relative">
        <div
          ref={containerRef}
          className="rounded-2xl bg-muted ring-1 ring-border touch-none"
          style={{ width: size, height: size }}
          aria-label={`Zone d'écriture pour ${character}`}
        />
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            <Loader2 size={20} className="animate-spin" aria-hidden />
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-card/95 px-4 text-center text-xs text-muted-foreground">
            {error}
          </div>
        )}
      </div>
      <div className="hidden">
        {/* Méthodes exposées via refs pour les parents — placeholder buttons pour test */}
        <button type="button" onClick={replay}>replay</button>
        <button type="button" onClick={startQuiz}>quiz</button>
        <button type="button" onClick={startChallenge}>challenge</button>
      </div>
    </div>
  );
}
