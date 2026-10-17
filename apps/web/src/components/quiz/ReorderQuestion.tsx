'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { ReorderQuestion } from '@sinora-learn/core';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface Props {
  question: ReorderQuestion;
  onAnswer: (order: string[], correct: boolean) => void;
  onContinue: () => void;
}

interface Slot {
  /** Position originale dans `question.pieces` — sert de clé stable. */
  originIndex: number;
  piece: string;
}

export function ReorderQuestionView({ question, onAnswer, onContinue }: Props) {
  const initialBank = useMemo<Slot[]>(
    () => question.pieces.map((piece, originIndex) => ({ piece, originIndex })),
    [question.pieces],
  );
  const [bank, setBank] = useState<Slot[]>(initialBank);
  const [tray, setTray] = useState<Slot[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);

  function pickFromBank(slot: Slot) {
    if (checked !== null) return;
    setBank((b) => b.filter((s) => s.originIndex !== slot.originIndex));
    setTray((t) => [...t, slot]);
  }

  function popFromTray(slot: Slot) {
    if (checked !== null) return;
    setTray((t) => t.filter((s) => s.originIndex !== slot.originIndex));
    setBank((b) => [...b, slot]);
  }

  function handleCheck() {
    if (tray.length !== question.correctOrder.length) return;
    const order = tray.map((s) => s.piece);
    const correct =
      order.length === question.correctOrder.length &&
      order.every((p, i) => p === question.correctOrder[i]);
    setChecked(correct);
    onAnswer(order, correct);
  }

  const trayFull = tray.length === question.correctOrder.length;

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {question.prompt}
        </p>
        <Card className="px-5 py-5">
          <p className="text-sm text-primary">{question.pinyin}</p>
          <p className="mt-1 text-xs text-muted-foreground">{question.translation}</p>
        </Card>
        {/* Tray (réponse en cours) */}
        <div
          className={cn(
            'flex min-h-[64px] flex-wrap gap-2 rounded-lg border-2 border-dashed p-3 transition-colors',
            checked === true && 'border-success/60 bg-success/5',
            checked === false && 'border-destructive/60 bg-destructive/5',
            checked === null && 'border-border bg-muted/40',
          )}
        >
          <AnimatePresence initial={false}>
            {tray.map((slot) => (
              <motion.button
                key={`tray-${slot.originIndex}`}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                disabled={checked !== null}
                onClick={() => popFromTray(slot)}
                className="display-text inline-flex items-center gap-1 rounded-md bg-card px-3 py-2 text-2xl font-semibold text-foreground shadow-sm"
              >
                {slot.piece}
                {checked === null && <X size={12} className="text-muted-foreground" />}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
        {/* Banque */}
        <div className="flex flex-wrap gap-2">
          <AnimatePresence initial={false}>
            {bank.map((slot) => (
              <motion.button
                key={`bank-${slot.originIndex}`}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                disabled={checked !== null}
                onClick={() => pickFromBank(slot)}
                className="display-text rounded-md border border-border bg-card px-3 py-2 text-2xl font-semibold text-foreground hover:bg-muted"
              >
                {slot.piece}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
      {checked === null ? (
        <Button size="lg" block disabled={!trayFull} onClick={handleCheck}>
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
