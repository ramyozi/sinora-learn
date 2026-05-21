'use client';

/**
 * Hook React centralisé pour la lecture audio des mots chinois.
 *
 * State machine :
 *   idle → playing → idle
 *   idle → playing → error → idle (après acquittement / nouveau play)
 *
 * `play(text)` est idempotent : un nouvel appel arrête la lecture en cours
 * et démarre la nouvelle. Le hook expose aussi `currentText` pour permettre
 * le surlignage du mot actif côté UI.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { getTTSEngine, type TTSOptions } from '@sinora-learn/core';

export type TTSState = 'idle' | 'playing' | 'error';

export interface UseChineseTTSReturn {
  state: TTSState;
  isPlaying: boolean;
  currentText: string | null;
  error: string | null;
  engineUsed: string | null;
  play: (text: string, opts?: TTSOptions) => Promise<void>;
  stop: () => void;
}

export function useChineseTTS(): UseChineseTTSReturn {
  const [state, setState] = useState<TTSState>('idle');
  const [currentText, setCurrentText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [engineUsed, setEngineUsed] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    getTTSEngine().stop();
    setState('idle');
    setCurrentText(null);
  }, []);

  const play = useCallback(
    async (text: string, opts: TTSOptions = {}) => {
      if (!text.trim()) return;
      // Idempotence : on coupe toute lecture précédente.
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setError(null);
      setCurrentText(text);
      setState('playing');

      const engine = getTTSEngine();
      try {
        await engine.speak(text, { ...opts, signal: controller.signal });
        if (controller.signal.aborted) return;
        setEngineUsed(engine.lastUsed);
        setState('idle');
        setCurrentText(null);
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'TTS failed');
        setEngineUsed(engine.lastUsed);
        setState('error');
        setCurrentText(null);
      }
    },
    [],
  );

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      getTTSEngine().stop();
    };
  }, []);

  return {
    state,
    isPlaying: state === 'playing',
    currentText,
    error,
    engineUsed,
    play,
    stop,
  };
}
