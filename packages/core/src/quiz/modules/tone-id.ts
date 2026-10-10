import type { Tone, Word } from '@sinora-learn/content';

import type { ToneIdQuestion } from '../types';

interface Opts {
  count: number;
}

/**
 * Vérifie qu'un mot peut générer une question d'identification de ton.
 *
 * Exige `tonePattern` non vide. On évite les mots dont toutes les syllabes
 * sont neutres (peu pédagogique pour drill de tons).
 */
export function canGenerateToneId(word: Word): boolean {
  if (!word.tonePattern || word.tonePattern.length === 0) return false;
  if (!word.pinyin) return false;
  return word.tonePattern.some((t) => t !== 5);
}

/**
 * Génère N questions "Quel ton porte la syllabe X de Y ?".
 *
 * Pour chaque mot, on cible une syllabe non-neutre choisie au hasard,
 * on affiche le pinyin avec un trou de ton sur cette syllabe (les autres
 * gardent leur marque), et on demande le ton parmi 1/2/3/4 (+5 si pertinent).
 */
export function generateToneId(words: Word[], opts: Opts): ToneIdQuestion[] {
  const eligible = words.filter(canGenerateToneId);
  if (eligible.length === 0) return [];

  const sample = pickN(eligible, opts.count);

  return sample
    .map((w, i) => buildQuestion(w, i))
    .filter((q): q is ToneIdQuestion => q !== null);
}

function buildQuestion(word: Word, salt: number): ToneIdQuestion | null {
  const syllables = word.pinyin.trim().split(/\s+/);
  const tones = word.tonePattern!;
  if (syllables.length !== tones.length) return null;

  // Cible une syllabe non-neutre au hasard.
  const candidates = tones
    .map((t, idx) => ({ tone: t, idx }))
    .filter(({ tone }) => tone !== 5);
  if (candidates.length === 0) return null;
  const target = candidates[Math.floor(Math.random() * candidates.length)]!;

  const pinyinMasked = syllables
    .map((s, idx) => (idx === target.idx ? stripTones(s) : s))
    .join(' ');

  return {
    kind: 'tone-id',
    id: `tone-${word.id}-${salt}`,
    prompt:
      syllables.length === 1
        ? 'Quel est le ton de ce caractère ?'
        : `Quel est le ton de la syllabe « ${stripTones(syllables[target.idx]!)} » ?`,
    hanzi: word.hanzi,
    pinyinMasked,
    pinyinFull: word.pinyin,
    syllableIndex: target.idx,
    correctTone: target.tone as Tone,
    translation: word.translation,
    wordId: word.id,
  };
}

const TONE_MAP: Record<string, string> = {
  ā: 'a', á: 'a', ǎ: 'a', à: 'a',
  ē: 'e', é: 'e', ě: 'e', è: 'e',
  ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
  ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
  ǖ: 'ü', ǘ: 'ü', ǚ: 'ü', ǜ: 'ü',
  Ā: 'A', Á: 'A', Ǎ: 'A', À: 'A',
  Ē: 'E', É: 'E', Ě: 'E', È: 'E',
};

/** Retire les marques de ton d'une syllabe pinyin pour ne pas spoiler. */
function stripTones(syllable: string): string {
  return syllable
    .split('')
    .map((c) => TONE_MAP[c] ?? c)
    .join('');
}

function pickN<T>(arr: T[], n: number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a.slice(0, Math.min(n, a.length));
}
