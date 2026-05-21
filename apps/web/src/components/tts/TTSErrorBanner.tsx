'use client';

import { AlertCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTTS } from './TTSProvider';

export function TTSErrorBanner() {
  const { state, error, stop } = useTTS();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (state === 'error') setDismissed(false);
  }, [state, error]);

  if (state !== 'error' || dismissed || !error) return null;

  return (
    <div
      role="alert"
      className="fixed inset-x-0 bottom-24 z-50 mx-auto w-fit max-w-[min(90vw,28rem)] rounded-full border border-destructive/40 bg-destructive/10 px-4 py-2 text-sm text-destructive shadow-md backdrop-blur md:bottom-6"
    >
      <div className="flex items-center gap-2">
        <AlertCircle size={16} aria-hidden />
        <span className="line-clamp-1">Audio indisponible. Vérifie ta connexion.</span>
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            stop();
          }}
          aria-label="Fermer"
          className="rounded p-1 hover:bg-destructive/10"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
