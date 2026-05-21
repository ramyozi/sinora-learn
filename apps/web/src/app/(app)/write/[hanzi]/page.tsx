'use client';

import { use, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eraser, Play, RotateCcw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { RiveMascotte } from '@/components/rive/RiveMascotte';

export default function WritePage({ params }: { params: Promise<{ hanzi: string }> }) {
  const router = useRouter();
  const { hanzi } = use(params);
  const character = decodeURIComponent(hanzi);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<unknown>(null);
  const [error, setError] = useState<string | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [mode, setMode] = useState<'animate' | 'quiz' | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const HanziWriter = (await import('hanzi-writer')).default;
        if (cancelled || !containerRef.current) return;
        containerRef.current.innerHTML = '';
        const writer = HanziWriter.create(containerRef.current, character, {
          width: 240,
          height: 240,
          padding: 8,
          strokeColor: 'hsl(var(--foreground))',
          radicalColor: 'hsl(var(--primary))',
          drawingColor: 'hsl(var(--accent))',
          showHintAfterMisses: 1,
          strokeAnimationSpeed: 1,
          delayBetweenStrokes: 150,
        });
        writerRef.current = writer;
      } catch (e) {
        if (!cancelled) {
          setError(
            e instanceof Error && e.message.includes('character data')
              ? `Caractère « ${character} » indisponible hors-ligne pour le moment.`
              : "Impossible de charger le module d'écriture.",
          );
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [character]);

  function animate() {
    setMode('animate');
    setScore(null);
    const w = writerRef.current as { animateCharacter?: () => void } | null;
    w?.animateCharacter?.();
  }

  function quiz() {
    setMode('quiz');
    setScore(null);
    const w = writerRef.current as
      | {
          quiz?: (opts?: {
            onComplete?: (summary: { totalMistakes: number }) => void;
          }) => void;
        }
      | null;
    w?.quiz?.({
      onComplete: (s) => {
        const s2 = Math.max(0, 100 - s.totalMistakes * 12);
        setScore(s2);
      },
    });
  }

  function reset() {
    setScore(null);
    const w = writerRef.current as { cancelQuiz?: () => void; hideCharacter?: () => void } | null;
    w?.cancelQuiz?.();
  }

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col px-5 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1.25rem)] md:px-0 md:py-10">
      <header className="mb-4 flex items-center gap-3">
        <Button variant="outline" size="icon" onClick={() => router.back()} aria-label="Fermer">
          <X size={18} />
        </Button>
        <h1 className="display-text text-xl font-bold text-foreground">Tracer</h1>
      </header>

      <div className="flex flex-1 flex-col gap-5">
        <Card className="flex flex-col items-center px-6 py-8">
          {error ? (
            <div className="flex flex-col items-center gap-3 text-center">
              <RiveMascotte mood="sad" size={120} />
              <p className="text-sm text-muted-foreground">{error}</p>
            </div>
          ) : (
            <>
              <div
                ref={containerRef}
                className="rounded-2xl bg-muted"
                style={{ width: 240, height: 240 }}
              />
              <p className="mt-4 text-xs text-muted-foreground">
                {mode === 'quiz'
                  ? "Trace les traits dans l'ordre. Tu peux te tromper deux fois."
                  : mode === 'animate'
                    ? "Observe l'ordre des traits."
                    : 'Démarre par regarder, puis essaie à ton tour.'}
              </p>
            </>
          )}
        </Card>

        {score !== null && (
          <Card className="bg-accent text-accent-foreground">
            <div className="p-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
                Précision
              </p>
              <p className="display-text mt-1 text-4xl font-bold">{score}%</p>
              <p className="mt-1 text-xs opacity-80">
                {score >= 80
                  ? 'Excellent.'
                  : score >= 50
                    ? 'Bien. Réessaie pour viser le haut.'
                    : "Pas grave : recommence pour ancrer l'ordre."}
              </p>
            </div>
          </Card>
        )}

        <div className="flex gap-2">
          <Button variant="outline" block onClick={animate}>
            <Play size={16} /> Animer
          </Button>
          <Button block onClick={quiz}>
            <Eraser size={16} /> S&apos;entraîner
          </Button>
          <Button variant="ghost" size="icon" onClick={reset} aria-label="Réinitialiser">
            <RotateCcw size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
