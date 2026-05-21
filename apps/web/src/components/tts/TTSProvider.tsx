'use client';

/**
 * TTSProvider : partage l'état du hook useChineseTTS dans toute l'app.
 *
 * Un seul moteur est instancié (singleton dans `core/audio/engine`). Le
 * provider centralise l'état React pour que `HanziText`, `SpeakButton` et
 * d'autres consommateurs voient la même lecture en cours, et puissent
 * surligner le mot actif.
 */

import { createContext, useContext, type ReactNode } from 'react';
import { useChineseTTS, type UseChineseTTSReturn } from '@sinora-learn/core';

const TTSContext = createContext<UseChineseTTSReturn | null>(null);

export function TTSProvider({ children }: { children: ReactNode }) {
  const value = useChineseTTS();
  return <TTSContext.Provider value={value}>{children}</TTSContext.Provider>;
}

export function useTTS(): UseChineseTTSReturn {
  const ctx = useContext(TTSContext);
  if (!ctx) {
    throw new Error('useTTS must be used inside <TTSProvider>');
  }
  return ctx;
}
