'use client';

/**
 * RiveMascotte — wrapper Rive avec fallback SVG.
 *
 * Si `src` est fourni et que le fichier .riv charge correctement, on rend
 * l'animation Rive. Sinon on retombe sur la mascotte SVG existante (Mei).
 *
 * Usage :
 *   <RiveMascotte mood="cheer" />                          // SVG fallback
 *   <RiveMascotte src="/rive/mei-idle.riv" />              // Rive si dispo
 *   <RiveMascotte src="/rive/mei.riv" stateMachine="Mood"  // state machine
 *                 input={{ name: 'state', value: 1 }} />
 *
 * Les fichiers .riv vont dans `apps/web/public/rive/`.
 */

import { useEffect, useState } from 'react';
import { useRive, useStateMachineInput } from '@rive-app/react-canvas';
import { Mascot, type MascotMood } from '@sinora-learn/ui';
import { cn } from '@/lib/utils';

interface RiveMascotteProps {
  src?: string;
  stateMachine?: string;
  mood?: MascotMood;
  size?: number;
  className?: string;
  /** Show drop shadow under the mascot (SVG fallback only). */
  withShadow?: boolean;
  /** Optional Rive input to drive (e.g. mood index). */
  input?: { name: string; value: number | boolean };
}

export function RiveMascotte({
  src,
  stateMachine,
  mood = 'idle',
  size = 160,
  className,
  withShadow = true,
  input,
}: RiveMascotteProps) {
  const [loadFailed, setLoadFailed] = useState(false);

  // Probe the .riv file existence before mounting Rive (avoid noisy 404 logs).
  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    fetch(src, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        if (!res.ok) setLoadFailed(true);
      })
      .catch(() => !cancelled && setLoadFailed(true));
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!src || loadFailed) {
    return <Mascot mood={mood} size={size} className={className} withShadow={withShadow} />;
  }

  return <RiveCanvas src={src} stateMachine={stateMachine} size={size} className={className} input={input} />;
}

interface RiveCanvasProps {
  src: string;
  stateMachine?: string;
  size: number;
  className?: string;
  input?: { name: string; value: number | boolean };
}

function RiveCanvas({ src, stateMachine, size, className, input }: RiveCanvasProps) {
  const { rive, RiveComponent } = useRive({
    src,
    stateMachines: stateMachine,
    autoplay: true,
  });

  const driverInput = useStateMachineInput(rive, stateMachine, input?.name);
  useEffect(() => {
    if (!driverInput || !input) return;
    driverInput.value = input.value;
  }, [driverInput, input]);

  return (
    <div
      className={cn('inline-block', className)}
      style={{ width: size, height: size }}
    >
      <RiveComponent />
    </div>
  );
}
