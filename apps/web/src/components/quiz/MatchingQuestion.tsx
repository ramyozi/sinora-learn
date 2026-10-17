'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { MatchingQuestion } from '@sinora-learn/core';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface Props {
  question: MatchingQuestion;
  onAnswer: (mapping: number[], correct: boolean) => void;
  onContinue: () => void;
}

type Selection =
  | { side: 'left'; index: number }
  | { side: 'right'; index: number }
  | null;

export function MatchingQuestionView({ question, onAnswer, onContinue }: Props) {
  const [selection, setSelection] = useState<Selection>(null);
  /** Pour chaque index de `left`, l'index de `right` apparié — ou null. */
  const [mapping, setMapping] = useState<(number | null)[]>(
    () => question.left.map(() => null),
  );
  const [checked, setChecked] = useState<boolean | null>(null);

  const usedRight = useMemo(
    () => new Set(mapping.filter((v): v is number => v !== null)),
    [mapping],
  );

  const complete = mapping.every((v) => v !== null);

  function handlePick(side: 'left' | 'right', index: number) {
    if (checked !== null) return;
    // Si on tape sur une paire déjà créée, on la défait.
    if (side === 'left' && mapping[index] !== null) {
      const next = [...mapping];
      next[index] = null;
      setMapping(next);
      setSelection(null);
      return;
    }
    if (side === 'right' && usedRight.has(index)) {
      const next = mapping.map((v) => (v === index ? null : v));
      setMapping(next);
      setSelection(null);
      return;
    }

    if (selection === null) {
      setSelection({ side, index });
      return;
    }
    if (selection.side === side) {
      // Re-sélection du même côté → on remplace.
      setSelection({ side, index });
      return;
    }
    // Appariement.
    const leftIdx = side === 'left' ? index : selection.index;
    const rightIdx = side === 'right' ? index : selection.index;
    const next = [...mapping];
    // Libère la précédente paire éventuelle.
    for (let i = 0; i < next.length; i++) {
      if (next[i] === rightIdx) next[i] = null;
    }
    next[leftIdx] = rightIdx;
    setMapping(next);
    setSelection(null);
  }

  function handleCheck() {
    const final = mapping.map((v) => v ?? -1);
    const correct =
      final.length === question.correctMapping.length &&
      final.every((v, i) => v === question.correctMapping[i]);
    setChecked(correct);
    onAnswer(final, correct);
  }

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {question.prompt}
        </p>
        <Card className="px-5 py-5">
          <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2">
            <div className="flex flex-col gap-2">
              {question.left.map((item, i) => {
                const pairedTo = mapping[i];
                const isSelected = selection?.side === 'left' && selection.index === i;
                const isCorrect =
                  checked !== null && pairedTo === question.correctMapping[i];
                const isWrong =
                  checked !== null && pairedTo !== question.correctMapping[i];
                return (
                  <motion.button
                    key={`l-${i}`}
                    type="button"
                    whileTap={checked === null ? { scale: 0.97 } : undefined}
                    disabled={checked !== null}
                    onClick={() => handlePick('left', i)}
                    className={cn(
                      'rounded-md border bg-card px-3 py-3 text-left text-base font-semibold transition-colors',
                      isSelected && 'border-primary ring-2 ring-primary/50',
                      isCorrect && 'border-success/60 bg-success/10 text-success',
                      isWrong && 'border-destructive/60 bg-destructive/10 text-destructive',
                      !isSelected && !isCorrect && !isWrong && 'hover:bg-muted',
                    )}
                  >
                    {item}
                  </motion.button>
                );
              })}
            </div>
            <div className="flex flex-col items-center justify-around gap-2 px-1 text-xs text-muted-foreground">
              {question.left.map((_, i) => (
                <span key={i}>
                  {mapping[i] !== null ? '↔' : '·'}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              {question.right.map((item, i) => {
                const inUse = usedRight.has(i);
                const isSelected = selection?.side === 'right' && selection.index === i;
                return (
                  <motion.button
                    key={`r-${i}`}
                    type="button"
                    whileTap={checked === null ? { scale: 0.97 } : undefined}
                    disabled={checked !== null}
                    onClick={() => handlePick('right', i)}
                    className={cn(
                      'rounded-md border bg-card px-3 py-3 text-left text-sm transition-colors',
                      isSelected && 'border-primary ring-2 ring-primary/50',
                      inUse && !isSelected && 'border-accent bg-accent/10',
                      !isSelected && !inUse && 'hover:bg-muted',
                    )}
                  >
                    {item}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
      {checked === null ? (
        <Button size="lg" block disabled={!complete} onClick={handleCheck}>
          Vérifier
        </Button>
      ) : (
        <Button size="lg" block onClick={onContinue}>
          Continuer
        </Button>
      )}
    </div>
  );
}
