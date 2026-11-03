'use client';

import { motion } from 'framer-motion';
import type { Character, CharacterMood, CharacterTone, PortraitAsset } from '@sinora-learn/content';

import { cn } from '@/lib/utils';

interface Props {
  character: Character;
  size?: number;
  mood?: CharacterMood;
  /** Active une legere animation idle. */
  animated?: boolean;
  className?: string;
}

/**
 * Portrait stylise V2.
 * Cercle avec initiale du nom et couleur thematique.
 * Future : remplacement par illustration SVG riche ou Rive.
 */
export function CharacterPortrait({
  character,
  size = 64,
  mood = 'neutral',
  animated = false,
  className,
}: Props) {
  const asset = pickAsset(character, mood);
  const palette = TONE_PALETTE[character.tone];

  return (
    <motion.div
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full ring-1 ring-black/5 dark:ring-white/10',
        className,
      )}
      style={{
        width: size,
        height: size,
        background: palette.bg,
        color: palette.fg,
      }}
      animate={
        animated
          ? { y: [0, -2, 0], rotate: [0, 1, 0, -1, 0] }
          : undefined
      }
      transition={
        animated
          ? { repeat: Infinity, duration: 4, ease: 'easeInOut' }
          : undefined
      }
      aria-label={`Portrait de ${character.name.translation}`}
    >
      {renderAsset(asset, size)}
    </motion.div>
  );
}

function pickAsset(character: Character, mood: CharacterMood): PortraitAsset {
  return (
    character.portraits[mood] ??
    character.portraits.neutral ??
    { kind: 'initial', symbol: character.name.hanzi[0] ?? '?' }
  );
}

function renderAsset(asset: PortraitAsset, size: number) {
  if (asset.kind === 'initial') {
    return (
      <span
        className="display-text font-bold leading-none"
        style={{ fontSize: Math.round(size * 0.5) }}
      >
        {asset.symbol}
      </span>
    );
  }
  if (asset.kind === 'svg') {
    return (
      <img
        src={asset.src}
        alt=""
        width={size}
        height={size}
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <span className="text-xs text-muted-foreground">rive</span>
  );
}

const TONE_PALETTE: Record<CharacterTone, { bg: string; fg: string }> = {
  primary: { bg: 'hsl(12 80% 54%)', fg: '#fff5ef' },
  accent: { bg: 'hsl(158 56% 38%)', fg: '#effaf5' },
  success: { bg: 'hsl(158 50% 45%)', fg: '#effaf5' },
  gold: { bg: '#f08a07', fg: '#fff9ec' },
  jade: { bg: '#1e9970', fg: '#effaf5' },
  muted: { bg: 'hsl(40 10% 88%)', fg: 'hsl(40 14% 22%)' },
};
