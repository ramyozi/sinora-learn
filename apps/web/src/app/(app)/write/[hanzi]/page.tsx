'use client';

import { use, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eraser, Play, RotateCcw, X } from 'lucide-react';
import { Button, Card, HStack, Mascot, VStack } from '@sinora-learn/ui';

/**
 * Tracing d'un caractère via hanzi-writer.
 *
 * Le composant charge la lib dynamiquement (côté client uniquement) car elle
 * dépend de canvas DOM et n'a pas d'utilité en SSR.
 */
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
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const HanziWriter = (await import('hanzi-writer')).default;
        if (cancelled || !containerRef.current) return;
        containerRef.current.innerHTML = '';
        const writer = HanziWriter.create(containerRef.current, character, {
          width: 240,
          height: 240,
          padding: 8,
          strokeColor: '#171612',
          radicalColor: '#e8462a',
          drawingColor: '#1e9970',
          showHintAfterMisses: 1,
          strokeAnimationSpeed: 1,
          delayBetweenStrokes: 150,
        });
        writerRef.current = writer;
        cleanup = () => {
          /* writer has no destroy in v3; clearing container is enough */
        };
      } catch (e) {
        if (!cancelled) {
          setError(
            e instanceof Error && e.message.includes('character data')
              ? `Caractère « ${character} » indisponible hors-ligne pour le moment.`
              : 'Impossible de charger le module d\'écriture.',
          );
        }
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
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
        const score = Math.max(0, 100 - s.totalMistakes * 12);
        setScore(score);
      },
    });
  }

  function reset() {
    setScore(null);
    const w = writerRef.current as { cancelQuiz?: () => void; hideCharacter?: () => void } | null;
    w?.cancelQuiz?.();
  }

  return (
    <div className="flex min-h-[100dvh] flex-col px-5 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1.25rem)]">
      <header className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="fermer"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink-600 ring-1 ring-ink-200"
        >
          <X size={18} />
        </button>
        <h1 className="display-text text-xl font-bold text-ink-900">Tracer</h1>
      </header>

      <VStack gap={6} className="flex-1">
        <Card className="flex flex-col items-center !py-8">
          {error ? (
            <VStack gap={3} className="text-center">
              <Mascot mood="sad" size={120} />
              <p className="text-sm text-ink-600">{error}</p>
            </VStack>
          ) : (
            <>
              <div
                ref={containerRef}
                className="rounded-2xl bg-ink-50 ring-1 ring-ink-100"
                style={{ width: 240, height: 240 }}
              />
              <p className="mt-4 text-xs text-ink-500">
                {mode === 'quiz'
                  ? 'Trace les traits dans l\'ordre. Tu peux te tromper deux fois.'
                  : mode === 'animate'
                    ? 'Observe l\'ordre des traits.'
                    : 'Démarre par regarder, puis essaie à ton tour.'}
              </p>
            </>
          )}
        </Card>

        {score !== null && (
          <Card tone={score >= 80 ? 'jade' : score >= 50 ? 'gold' : 'brand'} className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider opacity-80">Précision</p>
            <p className="display-text text-4xl font-bold">{score}%</p>
            <p className="mt-1 text-xs opacity-80">
              {score >= 80
                ? 'Excellent.'
                : score >= 50
                  ? 'Bien. Réessaie pour viser le haut.'
                  : 'Pas grave — recommence pour ancrer l\'ordre.'}
            </p>
          </Card>
        )}

        <HStack gap={2}>
          <Button variant="secondary" block leadingIcon={<Play size={16} />} onClick={animate}>
            Animer
          </Button>
          <Button block leadingIcon={<Eraser size={16} />} onClick={quiz}>
            S'entraîner
          </Button>
          <Button variant="ghost" leadingIcon={<RotateCcw size={16} />} onClick={reset} aria-label="reset" />
        </HStack>
      </VStack>
    </div>
  );
}
