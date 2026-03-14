'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@sinora-learn/ui';

interface ChoiceCardProps {
  emoji: string;
  title: string;
  description?: string;
  selected?: boolean;
  onClick: () => void;
  accent?: 'brand' | 'jade' | 'gold' | 'ink';
  trailing?: ReactNode;
}

const accents = {
  brand: {
    ring: 'ring-brand-400',
    bg: 'bg-brand-50',
    text: 'text-brand-700',
  },
  jade: {
    ring: 'ring-jade-400',
    bg: 'bg-jade-50',
    text: 'text-jade-700',
  },
  gold: {
    ring: 'ring-gold-400',
    bg: 'bg-gold-50',
    text: 'text-gold-700',
  },
  ink: {
    ring: 'ring-ink-700',
    bg: 'bg-ink-100',
    text: 'text-ink-800',
  },
};

export function ChoiceCard({
  emoji,
  title,
  description,
  selected,
  onClick,
  accent = 'brand',
  trailing,
}: ChoiceCardProps) {
  const a = accents[accent];
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
      className={cn(
        'flex w-full items-center gap-4 rounded-card bg-white p-4 text-left ring-1 ring-ink-200 transition-all',
        'shadow-[0_4px_16px_-8px_rgba(74,22,17,0.12)]',
        selected && `${a.bg} ring-2 ${a.ring}`,
      )}
    >
      <span
        className={cn(
          'flex h-12 w-12 flex-none items-center justify-center rounded-2xl text-2xl',
          selected ? 'bg-white' : 'bg-ink-50',
        )}
      >
        {emoji}
      </span>
      <span className="flex-1">
        <span className={cn('block font-semibold', selected ? a.text : 'text-ink-800')}>
          {title}
        </span>
        {description && (
          <span className="mt-0.5 block text-sm text-ink-500">{description}</span>
        )}
      </span>
      {trailing}
    </motion.button>
  );
}
