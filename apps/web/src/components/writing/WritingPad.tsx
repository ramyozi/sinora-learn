'use client';

/**
 * WritingPad : canvas + barre de contrôles (animer / s'entraîner / challenge).
 *
 * Couche au-dessus de WritingCanvas qui ajoute la barre d'actions et
 * gère le passage en mode quiz par un ref interne vers l'engine.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Play, RotateCcw, Trophy } from 'lucide-react';
import { useTheme } from 'next-themes';
import { createEngine, type WritingEngineHandle, type WritingScoreSummary } from '@sinora-learn/core';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type WritingPadMode = 'study' | 'trace' | 'challenge';

interface WritingPadProps {
  character: string;
  size?: number;
  className?: string;
  onScore?: (summary: WritingScoreSummary) => void;
}

export function WritingPad({ character, size = 260, className, onScore }: WritingPadProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<WritingEngineHandle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<WritingPadMode>('study');
  const [lastScore, setLastScore] = useState<WritingScoreSummary | null>(null);
  // `resolvedTheme` change quand l'utilisateur bascule light/dark/calm.
  // L'engine doit être ré-instancié pour relire les tokens hanzi-* et
  // appliquer les nouvelles couleurs au SVG (hanzi-writer ne supporte
  // pas le re-paint dynamique des couleurs).
  const { resolvedTheme } = useTheme();

  const handleScore = useCallback(
    (summary: WritingScoreSummary) => {
      setLastScore(summary);
      onScore?.(summary);
    },
    [onScore],
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setLastScore(null);
    setMode('study');

    (async () => {
      if (!containerRef.current) return;
      try {
        const engine = await createEngine(containerRef.current, character, { size });
        if (cancelled) {
          engine.destroy();
          return;
        }
        engineRef.current = engine;
        setLoading(false);
      } catch (e) {
        if (cancelled) return;
        setError(
          e instanceof Error && e.message.includes('character data')
            ? `Caractère « ${character} » indisponible.`
            : "Impossible de charger le module d'écriture.",
        );
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, [character, size, resolvedTheme]);

  function animate() {
    setMode('study');
    setLastScore(null);
    engineRef.current?.animate();
  }

  function startTrace() {
    setMode('trace');
    setLastScore(null);
    const engine = engineRef.current;
    if (!engine) return;
    engine.showCharacter();
    engine.quiz({ onComplete: handleScore });
  }

  function startChallenge() {
    setMode('challenge');
    setLastScore(null);
    const engine = engineRef.current;
    if (!engine) return;
    engine.hideCharacter();
    engine.quiz({ onComplete: handleScore });
  }

  function reset() {
    setLastScore(null);
    engineRef.current?.cancelQuiz();
    engineRef.current?.showCharacter();
    setMode('study');
  }

  const hint =
    mode === 'trace'
      ? "Trace chaque trait dans l'ordre. Une indication apparaîtra après deux fautes."
      : mode === 'challenge'
        ? "À toi de jouer sans modèle. L'ordre des traits compte."
        : 'Observe l\'ordre puis lance le mode entraînement.';

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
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
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-card/95 px-4 text-center text-xs text-muted-foreground">
            {error}
          </div>
        )}
      </div>

      <p className="max-w-xs text-center text-xs text-muted-foreground">{hint}</p>

      <div className="flex w-full max-w-xs flex-wrap items-center justify-center gap-2">
        <Button variant="outline" size="sm" onClick={animate} disabled={loading || !!error}>
          <Play size={14} /> Animer
        </Button>
        <Button size="sm" onClick={startTrace} disabled={loading || !!error}>
          <Eraser size={14} /> S&apos;entraîner
        </Button>
        <Button variant="accent" size="sm" onClick={startChallenge} disabled={loading || !!error}>
          <Trophy size={14} /> Challenge
        </Button>
        <Button variant="ghost" size="icon" onClick={reset} disabled={loading || !!error} aria-label="Réinitialiser">
          <RotateCcw size={14} />
        </Button>
      </div>

      {lastScore && <ScorePanel summary={lastScore} mode={mode} />}
    </div>
  );
}

function ScorePanel({ summary, mode }: { summary: WritingScoreSummary; mode: WritingPadMode }) {
  const tone = summary.score >= 80 ? 'success' : summary.score >= 50 ? 'warning' : 'destructive';
  const toneClass =
    tone === 'success'
      ? 'border-success/40 bg-success/10 text-success'
      : tone === 'warning'
        ? 'border-warning/40 bg-warning/10 text-foreground'
        : 'border-destructive/40 bg-destructive/10 text-destructive';

  const message =
    summary.score >= 90
      ? 'Excellent.'
      : summary.score >= 70
        ? 'Bien. Continue.'
        : summary.score >= 40
          ? 'Pas mal. Retente pour ancrer.'
          : "À retenter, l'ordre des traits compte.";

  return (
    <div className={cn('w-full max-w-xs rounded-lg border p-3 text-center', toneClass)}>
      <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
        {mode === 'challenge' ? 'Challenge' : 'Précision'}
      </p>
      <p className="display-text text-3xl font-bold">{summary.score}%</p>
      <p className="mt-1 text-xs opacity-80">{message}</p>
      <p className="mt-0.5 text-[11px] opacity-70">
        {summary.mistakes} faute{summary.mistakes > 1 ? 's' : ''} sur {summary.totalStrokes || '?'} trait
        {summary.totalStrokes > 1 ? 's' : ''}
      </p>
    </div>
  );
}
