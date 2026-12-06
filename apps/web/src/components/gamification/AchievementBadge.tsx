'use client';

import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Car,
  Check,
  CheckCheck,
  Coffee,
  Crown,
  Flame,
  GraduationCap,
  Layers,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Plane,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import type { Achievement } from '@sinora-learn/core';

import { cn } from '@/lib/utils';

interface Props {
  achievement: Achievement;
  unlocked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const TONE_STYLES: Record<Achievement['tone'], { bg: string; ring: string; fg: string }> = {
  bronze: { bg: '#b46a2a', ring: '#7e4513', fg: '#fff9ec' },
  silver: { bg: '#bfc8d0', ring: '#8f99a3', fg: '#22272d' },
  gold: { bg: '#f0a107', ring: '#9a5d05', fg: '#fff9ec' },
  jade: { bg: '#1e9970', ring: '#11614a', fg: '#effaf5' },
  cinnabar: { bg: '#d43e1f', ring: '#7a2210', fg: '#fff4ef' },
};

const SIZE_MAP = {
  sm: { box: 36, icon: 18 },
  md: { box: 56, icon: 26 },
  lg: { box: 80, icon: 38 },
};

/**
 * Map explicite des icones utilisees par le catalog d'achievements.
 * Permet le tree-shaking de lucide-react au build.
 */
const ICON_MAP: Record<string, LucideIcon> = {
  Award,
  BookOpen,
  Car,
  Check,
  CheckCheck,
  Coffee,
  Crown,
  Flame,
  GraduationCap,
  Layers,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Plane,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  Trophy,
};

export function AchievementBadge({
  achievement,
  unlocked = false,
  size = 'md',
  className,
}: Props) {
  const dims = SIZE_MAP[size];
  const palette = TONE_STYLES[achievement.tone];
  const IconCmp = ICON_MAP[achievement.icon] ?? Trophy;

  return (
    <motion.div
      className={cn('inline-flex shrink-0 items-center justify-center rounded-full', className)}
      style={{
        width: dims.box,
        height: dims.box,
        background: unlocked ? palette.bg : 'hsl(40 8% 80% / 0.35)',
        color: unlocked ? palette.fg : 'hsl(40 8% 38%)',
        boxShadow: unlocked ? `0 0 0 2px ${palette.ring}` : 'none',
        opacity: unlocked ? 1 : 0.55,
      }}
      whileHover={unlocked ? { scale: 1.05 } : undefined}
      aria-label={achievement.title}
      role="img"
    >
      <IconCmp size={dims.icon} aria-hidden />
    </motion.div>
  );
}
