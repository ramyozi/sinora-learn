/**
 * Engine d'écriture chinoise.
 *
 * Abstraction au-dessus de `hanzi-writer` : on encapsule l'API pour
 * pouvoir swapper la lib plus tard (HanziVG statique, lib alternative)
 * sans toucher les composants UI.
 *
 * Pas de dépendance React ici : le code est neutre, les hooks vivent
 * côté apps/web (voir `apps/web/src/components/writing/useWritingEngine.ts`).
 *
 * Côté SSR, ce module ne fait rien d'observable : tout le travail est
 * fait à l'intérieur d'un `useEffect` côté client, via `createEngine()`.
 */

export type WritingMode = 'animate' | 'quiz' | 'idle';

export interface WritingScoreSummary {
  /** 0-100, calculé à partir du nombre de fautes. */
  score: number;
  /** Nombre total de fautes constatées par hanzi-writer. */
  mistakes: number;
  /** Nombre total de traits du caractère. */
  totalStrokes: number;
}

export interface WritingEngineHandle {
  /** Joue l'animation des traits dans l'ordre. */
  animate(): void;
  /** Démarre le mode quiz : l'utilisateur trace les traits. */
  quiz(opts?: { onComplete?: (s: WritingScoreSummary) => void; onStroke?: (idx: number) => void }): void;
  /** Coupe le quiz en cours. */
  cancelQuiz(): void;
  /** Cache complètement le caractère (utile pour mode challenge). */
  hideCharacter(): void;
  /** Affiche à nouveau le caractère. */
  showCharacter(): void;
  /** Démonte proprement (vide le conteneur). */
  destroy(): void;
}

export interface WritingEngineOptions {
  size?: number;
  strokeColor?: string;
  drawingColor?: string;
  radicalColor?: string;
  showHintAfterMisses?: number;
  /** Si true, le caractère n'est pas visible au démarrage (mode challenge). */
  hidden?: boolean;
}

const DEFAULT_OPTIONS: Required<Omit<WritingEngineOptions, 'hidden'>> & { hidden: boolean } = {
  size: 240,
  strokeColor: 'hsl(var(--foreground))',
  drawingColor: 'hsl(var(--accent))',
  radicalColor: 'hsl(var(--primary))',
  showHintAfterMisses: 1,
  hidden: false,
};

/**
 * Crée un engine attaché à un élément du DOM, pour un caractère donné.
 * Charge dynamiquement `hanzi-writer` pour rester compatible SSR.
 */
export async function createEngine(
  container: HTMLElement,
  character: string,
  options: WritingEngineOptions = {},
): Promise<WritingEngineHandle> {
  if (typeof window === 'undefined') {
    throw new Error('writing engine is browser-only');
  }
  const opts = { ...DEFAULT_OPTIONS, ...options };

  const mod = await import('hanzi-writer');
  const HanziWriter = mod.default;

  container.innerHTML = '';
  const writer = HanziWriter.create(container, character, {
    width: opts.size,
    height: opts.size,
    padding: 8,
    strokeColor: opts.strokeColor,
    radicalColor: opts.radicalColor,
    drawingColor: opts.drawingColor,
    showHintAfterMisses: opts.showHintAfterMisses,
    strokeAnimationSpeed: 1,
    delayBetweenStrokes: 150,
    showCharacter: !opts.hidden,
  });

  // Capture pour mesurer le nombre total de traits une fois le caractère chargé.
  let totalStrokes = 0;
  void (writer as unknown as { getCharacterData?: () => Promise<{ strokes: unknown[] }> })
    .getCharacterData?.()
    .then((data) => {
      totalStrokes = data?.strokes?.length ?? 0;
    });

  return {
    animate() {
      (writer as unknown as { animateCharacter: () => void }).animateCharacter();
    },
    quiz(callbacks) {
      (writer as unknown as {
        quiz: (o?: {
          onComplete?: (s: { totalMistakes: number }) => void;
          onCorrectStroke?: (e: { strokeNum: number }) => void;
          onMistake?: (e: { strokeNum: number }) => void;
        }) => void;
      }).quiz({
        onComplete: (s) => {
          const mistakes = s.totalMistakes ?? 0;
          // Score décroissant linéaire : 12 points perdus par faute, plancher à 0.
          const score = Math.max(0, 100 - mistakes * 12);
          callbacks?.onComplete?.({
            score,
            mistakes,
            totalStrokes,
          });
        },
        onCorrectStroke: ({ strokeNum }) => callbacks?.onStroke?.(strokeNum),
      });
    },
    cancelQuiz() {
      (writer as unknown as { cancelQuiz?: () => void }).cancelQuiz?.();
    },
    hideCharacter() {
      (writer as unknown as { hideCharacter?: () => void }).hideCharacter?.();
    },
    showCharacter() {
      (writer as unknown as { showCharacter?: () => void }).showCharacter?.();
    },
    destroy() {
      try {
        (writer as unknown as { cancelQuiz?: () => void }).cancelQuiz?.();
      } catch {
        /* ignore */
      }
      container.innerHTML = '';
    },
  };
}
