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

/**
 * Calcule une taille de canvas adaptée à la largeur du viewport.
 * Basée sur la largeur seulement (stable : ne change pas quand la barre
 * d'adresse mobile apparaît/disparaît, contrairement à la hauteur).
 *
 * Sur tablette et desktop (largeur >= 768px), on laisse le canvas grandir
 * au-delà de `maxSize` jusqu'à 340px : la colonne de pratique y est large
 * et un canvas plus grand est plus confortable pour tracer.
 */
function responsiveSize(maxSize: number): number {
  if (typeof window === 'undefined') return Math.min(maxSize, 260);
  const w = window.innerWidth;
  const ceiling = w >= 768 ? Math.max(maxSize, 340) : maxSize;
  const fromWidth = w - 80;
  return Math.max(196, Math.min(ceiling, fromWidth));
}

export function WritingPad({ character, size = 280, className, onScore }: WritingPadProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<WritingEngineHandle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<WritingPadMode>('study');
  const [lastScore, setLastScore] = useState<WritingScoreSummary | null>(null);
  // Le canvas piège le tactile (`touch-action: none`) uniquement pendant
  // un tracé actif. En mode study, le tactile reste libre pour que le
  // scroll de la page fonctionne même si le canvas remplit l'écran.
  const [quizActive, setQuizActive] = useState(false);
  // Taille du canvas adaptée au viewport, recalculée au resize.
  const [padSize, setPadSize] = useState(() => responsiveSize(size));
  // `resolvedTheme` change quand l'utilisateur bascule light/dark/calm.
  // L'engine doit être ré-instancié pour relire les tokens hanzi-* et
  // appliquer les nouvelles couleurs au SVG (hanzi-writer ne supporte
  // pas le re-paint dynamique des couleurs).
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const onResize = () => setPadSize(responsiveSize(size));
    onResize();
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, [size]);

  const handleScore = useCallback(
    (summary: WritingScoreSummary) => {
      setLastScore(summary);
      setQuizActive(false);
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

    setQuizActive(false);

    (async () => {
      if (!containerRef.current) return;
      try {
        const engine = await createEngine(containerRef.current, character, { size: padSize });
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
  }, [character, padSize, resolvedTheme]);

  function animate() {
    setMode('study');
    setLastScore(null);
    setQuizActive(false);
    engineRef.current?.cancelQuiz();
    engineRef.current?.showCharacter();
    engineRef.current?.animate();
  }

  function startTrace() {
    const engine = engineRef.current;
    if (!engine) return;
    setMode('trace');
    setLastScore(null);
    setQuizActive(true);
    engine.showCharacter();
    engine.quiz({ onComplete: handleScore });
  }

  function startChallenge() {
    const engine = engineRef.current;
    if (!engine) return;
    setMode('challenge');
    setLastScore(null);
    setQuizActive(true);
    engine.hideCharacter();
    engine.quiz({ onComplete: handleScore });
  }

  function reset() {
    setLastScore(null);
    setQuizActive(false);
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
          className={cn(
            'rounded-2xl bg-muted ring-1 ring-border',
            // Le tactile n'est piégé que pendant un tracé actif : sinon le
            // scroll de la page reste possible en swipant sur le canvas.
            quizActive ? 'touch-none' : 'touch-pan-y',
          )}
          style={{ width: padSize, height: padSize }}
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
