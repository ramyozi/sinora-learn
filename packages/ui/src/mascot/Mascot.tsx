'use client';

/**
 * Mei : mascotte de Sinora Learn.
 *
 * Petit panda voyageur. SVG animé via Framer Motion.
 * Une intégration Rive viendra dans une version ultérieure ; cette implémentation
 * tient sa promesse émotionnelle (expressions lisibles, douceur d'animation) sans
 * dépendance binaire lourde au chargement initial.
 */

import { motion, AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';
import { cn } from '../cn';

export type MascotMood = 'idle' | 'happy' | 'sad' | 'cheer' | 'think' | 'wave';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  withShadow?: boolean;
}

export function Mascot({ mood = 'idle', size = 160, className, withShadow = true }: MascotProps) {
  const bob = useMemo(() => {
    switch (mood) {
      case 'cheer':
        return { y: [0, -16, 0], rotate: [0, -3, 3, 0] };
      case 'happy':
        return { y: [0, -6, 0] };
      case 'sad':
        return { y: [0, 2, 0] };
      case 'think':
        return { rotate: [-2, 2, -2] };
      case 'wave':
        return { rotate: [-1, 1, -1] };
      default:
        return { y: [0, -4, 0] };
    }
  }, [mood]);

  const bobDuration = mood === 'cheer' ? 0.9 : mood === 'idle' ? 3.2 : 2.2;

  return (
    <div
      className={cn('relative inline-flex items-end justify-center select-none', className)}
      style={{ width: size, height: size * 1.05 }}
    >
      <motion.div
        animate={bob}
        transition={{ duration: bobDuration, repeat: Infinity, ease: 'easeInOut' }}
        style={{ width: size, height: size }}
      >
        <PandaSVG mood={mood} />
      </motion.div>

      {withShadow && (
        <motion.div
          aria-hidden
          className="absolute bottom-0 left-1/2 h-2 rounded-pill bg-foreground/20 blur-[2px]"
          style={{ width: size * 0.55, translateX: '-50%' }}
          animate={{ scaleX: mood === 'cheer' ? [1, 0.8, 1] : [1, 0.95, 1] }}
          transition={{ duration: bobDuration, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <AnimatePresence>
        {mood === 'cheer' && <Sparkles size={size} />}
      </AnimatePresence>
    </div>
  );
}

function PandaSVG({ mood }: { mood: MascotMood }) {
  // Mouth/eye variants per mood
  const eyeY = mood === 'sad' ? 2 : 0;
  const mouthPath = useMemo(() => {
    switch (mood) {
      case 'happy':
      case 'cheer':
        return 'M88 130 Q100 142 112 130';
      case 'sad':
        return 'M88 138 Q100 128 112 138';
      case 'think':
        return 'M92 134 L108 134';
      case 'wave':
        return 'M90 132 Q100 140 110 132';
      default:
        return 'M92 132 Q100 138 108 132';
    }
  }, [mood]);

  const eyeSquint = mood === 'happy' || mood === 'cheer';

  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden>
      {/* Ears */}
      <motion.g
        animate={{ y: mood === 'sad' ? 6 : 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
      >
        <ellipse cx="50" cy="55" rx="22" ry="24" fill="hsl(var(--mascot-ink))" />
        <ellipse cx="150" cy="55" rx="22" ry="24" fill="hsl(var(--mascot-ink))" />
        <ellipse cx="50" cy="58" rx="11" ry="12" fill="#f4b9a4" opacity="0.7" />
        <ellipse cx="150" cy="58" rx="11" ry="12" fill="#f4b9a4" opacity="0.7" />
      </motion.g>

      {/* Head */}
      <ellipse cx="100" cy="105" rx="68" ry="62" fill="hsl(var(--mascot-skin))" stroke="hsl(var(--mascot-ink))" strokeWidth="3" />

      {/* Eye patches */}
      <motion.ellipse
        cx="74"
        cy={108 + eyeY}
        rx="18"
        ry={eyeSquint ? 10 : 20}
        fill="hsl(var(--mascot-ink))"
        transform="rotate(-15 74 108)"
        animate={{ ry: eyeSquint ? 10 : 20 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      />
      <motion.ellipse
        cx="126"
        cy={108 + eyeY}
        rx="18"
        ry={eyeSquint ? 10 : 20}
        fill="hsl(var(--mascot-ink))"
        transform="rotate(15 126 108)"
        animate={{ ry: eyeSquint ? 10 : 20 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      />

      {/* Eyes shine */}
      {!eyeSquint && (
        <>
          <circle cx="78" cy="106" r="4" fill="hsl(var(--mascot-skin))" />
          <circle cx="130" cy="106" r="4" fill="hsl(var(--mascot-skin))" />
        </>
      )}

      {/* Cheeks */}
      <circle cx="64" cy="132" r="7" fill="hsl(var(--mascot-cheek))" opacity="0.7" />
      <circle cx="136" cy="132" r="7" fill="hsl(var(--mascot-cheek))" opacity="0.7" />

      {/* Mouth */}
      <motion.path
        d={mouthPath}
        stroke="hsl(var(--mascot-ink))"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        animate={{ d: mouthPath }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />

      {/* Wave arm */}
      {mood === 'wave' && (
        <motion.g
          style={{ originX: '38px', originY: '155px' }}
          animate={{ rotate: [-15, 15, -15] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="38" cy="155" rx="14" ry="18" fill="hsl(var(--mascot-ink))" />
          <ellipse cx="34" cy="142" rx="6" ry="7" fill="hsl(var(--mascot-ink))" />
        </motion.g>
      )}

      {/* Cheer arms */}
      {mood === 'cheer' && (
        <>
          <motion.g
            initial={{ rotate: 0 }}
            animate={{ rotate: -25 }}
            transition={{ duration: 0.4, type: 'spring' }}
            style={{ originX: '40px', originY: '150px' }}
          >
            <ellipse cx="40" cy="135" rx="12" ry="22" fill="hsl(var(--mascot-ink))" />
          </motion.g>
          <motion.g
            initial={{ rotate: 0 }}
            animate={{ rotate: 25 }}
            transition={{ duration: 0.4, type: 'spring' }}
            style={{ originX: '160px', originY: '150px' }}
          >
            <ellipse cx="160" cy="135" rx="12" ry="22" fill="hsl(var(--mascot-ink))" />
          </motion.g>
        </>
      )}

      {/* Think bubble hand near chin */}
      {mood === 'think' && (
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <ellipse cx="135" cy="148" rx="10" ry="12" fill="hsl(var(--mascot-ink))" />
        </motion.g>
      )}
    </svg>
  );
}

function Sparkles({ size }: { size: number }) {
  const sparkles = [
    { cx: '12%', cy: '22%', delay: 0 },
    { cx: '85%', cy: '18%', delay: 0.15 },
    { cx: '78%', cy: '72%', delay: 0.3 },
    { cx: '8%', cy: '60%', delay: 0.45 },
  ];

  const sparkleSize = size * 0.14;

  return (
    <>
      {sparkles.map((s, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          width={sparkleSize}
          height={sparkleSize}
          fill="currentColor"
          aria-hidden
          className="pointer-events-none absolute text-amber-400"
          style={{ left: s.cx, top: s.cy }}
          initial={{ scale: 0, opacity: 0, rotate: 0 }}
          animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0], rotate: 180 }}
          transition={{ duration: 1.2, repeat: Infinity, delay: s.delay, ease: 'easeOut' }}
        >
          <path d="M12 2 L13.5 9 L20 10.5 L13.5 12 L12 19 L10.5 12 L4 10.5 L10.5 9 Z" />
        </motion.svg>
      ))}
    </>
  );
}
