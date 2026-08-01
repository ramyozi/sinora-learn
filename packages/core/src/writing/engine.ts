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
  /** Override les couleurs résolues depuis les tokens `--hanzi-*`. */
  strokeColor?: string;
  outlineColor?: string;
  highlightColor?: string;
  drawingColor?: string;
  radicalColor?: string;
  showHintAfterMisses?: number;
  /** Si true, le caractère n'est pas visible au démarrage (mode challenge). */
  hidden?: boolean;
}

const DEFAULT_OPTIONS = {
  size: 240,
  showHintAfterMisses: 1,
  hidden: false,
} as const;

/**
 * Convertit un triplet HSL (`h s% l%`) en hex.
 *
 * hanzi-writer 3.x parse seulement les couleurs avec un parseur maison qui
 * accepte hex et `rgb(r, g, b)` mais REJETTE la syntaxe CSS Color L4
 * `hsl(h s% l%)` (sans virgules) renvoyée par `getComputedStyle` quand on
 * lit une CSS var. On convertit donc systématiquement en hex.
 */
function hslTripletToHex(triplet: string): string | null {
  const match = triplet.trim().match(/^(\d+(?:\.\d+)?)[ ,]+(\d+(?:\.\d+)?)%[ ,]+(\d+(?:\.\d+)?)%/);
  if (!match) return null;
  const h = Number(match[1]);
  const s = Number(match[2]) / 100;
  const l = Number(match[3]) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = h / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (hp >= 0 && hp < 1) [r1, g1, b1] = [c, x, 0];
  else if (hp < 2) [r1, g1, b1] = [x, c, 0];
  else if (hp < 3) [r1, g1, b1] = [0, c, x];
  else if (hp < 4) [r1, g1, b1] = [0, x, c];
  else if (hp < 5) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];
  const m = l - c / 2;
  const to255 = (v: number) => Math.round((v + m) * 255);
  const hex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${hex(to255(r1))}${hex(to255(g1))}${hex(to255(b1))}`;
}

/**
 * Résout les tokens hanzi (`--hanzi-stroke`, `--hanzi-outline`,
 * `--hanzi-guide`, `--hanzi-success`, `--hanzi-error`) en couleurs hex
 * compatibles avec le parseur interne de hanzi-writer (qui ne supporte
 * pas la syntaxe CSS Color Level 4).
 *
 * Hors navigateur, retombe sur les couleurs statiques du thème light.
 */
function resolveTheme(): {
  strokeColor: string;
  outlineColor: string;
  highlightColor: string;
  drawingColor: string;
  errorColor: string;
  radicalColor: string;
} {
  const fallback = {
    strokeColor: '#3a352d',
    outlineColor: '#c9c5bf',
    highlightColor: '#9d9385',
    drawingColor: '#319a64',
    errorColor: '#d23434',
    radicalColor: '#e8462a',
  };
  if (typeof window === 'undefined' || typeof document === 'undefined') return fallback;
  const cs = getComputedStyle(document.documentElement);
  const pick = (name: string, fb: string) => {
    const v = cs.getPropertyValue(name).trim();
    if (!v) return fb;
    return hslTripletToHex(v) ?? fb;
  };
  return {
    strokeColor: pick('--hanzi-stroke', fallback.strokeColor),
    outlineColor: pick('--hanzi-outline', fallback.outlineColor),
    highlightColor: pick('--hanzi-guide', fallback.highlightColor),
    drawingColor: pick('--hanzi-success', fallback.drawingColor),
    errorColor: pick('--hanzi-error', fallback.errorColor),
    // Le radical reste sur la teinte cinnabar pour distinguer les radicaux
    // dans le caractère ; on lit `--primary` qui suit déjà le thème.
    radicalColor: pick('--primary', fallback.radicalColor),
  };
}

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
  const theme = resolveTheme();
  const opts = { ...DEFAULT_OPTIONS, ...theme, ...options };

  const mod = await import('hanzi-writer');
  // hanzi-writer expose le constructeur comme default ou comme l'export
  // entier selon le bundler. On gère les deux cas.
  const HanziWriter =
    (mod as unknown as { default?: typeof import('hanzi-writer').default }).default ??
    (mod as unknown as typeof import('hanzi-writer').default);

  container.innerHTML = '';
  const writer = HanziWriter.create(container, character, {
    width: opts.size,
    height: opts.size,
    padding: 8,
    strokeColor: opts.strokeColor,
    outlineColor: opts.outlineColor,
    highlightColor: opts.highlightColor,
    drawingColor: opts.drawingColor,
    radicalColor: opts.radicalColor,
    showHintAfterMisses: opts.showHintAfterMisses,
    strokeAnimationSpeed: 1,
    delayBetweenStrokes: 150,
    showCharacter: !opts.hidden,
    onLoadCharDataError: (err: unknown) => {
      // eslint-disable-next-line no-console
      console.error('[writing-engine] data load failed', character, err);
    },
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
