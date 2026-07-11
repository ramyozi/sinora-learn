'use client';

/**
 * Sélecteur du mode de quiz appliqué dans les leçons.
 *
 *  - comprehension : QCM traduction (existant)
 *  - writing       : tracer le caractère
 *  - mixed         : alterne les deux
 */

import { useProfile, type QuizMode } from '@sinora-learn/core';
import { BookOpen, PenLine, Shuffle } from 'lucide-react';
import { cn } from '@/lib/utils';

const OPTIONS: Array<{ value: QuizMode; label: string; description: string; icon: typeof BookOpen }> = [
  {
    value: 'comprehension',
    label: 'Compréhension',
    description: 'QCM traduction.',
    icon: BookOpen,
  },
  {
    value: 'writing',
    label: 'Écriture',
    description: 'Tracer le caractère.',
    icon: PenLine,
  },
  {
    value: 'mixed',
    label: 'Mixte',
    description: 'Alterne les deux.',
    icon: Shuffle,
  },
];

export function QuizModeSelector() {
  const quizMode = useProfile((s) => s.quizMode);
  const setField = useProfile((s) => s.setField);

  return (
    <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted p-1">
      {OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const active = quizMode === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => void setField('quizMode', opt.value)}
            aria-pressed={active}
            title={opt.description}
            className={cn(
              'flex flex-col items-center gap-1 rounded-md px-3 py-3 text-xs font-semibold transition-colors',
              active
                ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon size={18} aria-hidden />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
