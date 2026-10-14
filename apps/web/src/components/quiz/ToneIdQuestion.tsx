'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { ToneIdQuestion } from '@sinora-learn/core';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { HanziText, SpeakButton } from '@/components/tts';
import { cn } from '@/lib/utils';

const TONES: Array<{ value: 1 | 2 | 3 | 4 | 5; label: string; mark: string }> = [
  { value: 1, label: 'Ton 1', mark: '¯' },
  { value: 2, label: 'Ton 2', mark: 'ˊ' },
  { value: 3, label: 'Ton 3', mark: 'ˇ' },
  { value: 4, label: 'Ton 4', mark: 'ˋ' },
  { value: 5, label: 'Neutre', mark: '·' },
];

interface Props {
  question: ToneIdQuestion;
  onAnswer: (tone: 1 | 2 | 3 | 4 | 5, correct: boolean) => void;
  onContinue: () => void;
}

export function ToneIdQuestionView({ question, onAnswer, onContinue }: Props) {
  const [picked, setPicked] = useState<1 | 2 | 3 | 4 | 5 | null>(null);

  function handlePick(t: 1 | 2 | 3 | 4 | 5) {
    if (picked !== null) return;
    setPicked(t);
    onAnswer(t, t === question.correctTone);
  }

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {question.prompt}
        </p>
        <Card className="px-6 py-10 text-center">
          <HanziText
            text={question.hanzi}
            as="p"
            className="text-5xl font-bold text-foreground sm:text-6xl"
          />
          <p className="mt-3 text-xl text-primary">
            {picked === null ? question.pinyinMasked : question.pinyinFull}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{question.translation}</p>
          <SpeakButton text={question.hanzi} className="mt-3" size="sm" variant="outline" label="Écouter" />
        </Card>
        <div className="grid grid-cols-5 gap-2">
          {TONES.map((t) => {
            const isPicked = picked === t.value;
            const isCorrect = picked !== null && t.value === question.correctTone;
            const isWrong = isPicked && t.value !== question.correctTone;
            return (
              <motion.button
                key={t.value}
                type="button"
                whileTap={picked === null ? { scale: 0.94 } : undefined}
                disabled={picked !== null}
                onClick={() => handlePick(t.value)}
                className={cn(
                  'rounded-lg border bg-card px-2 py-4 text-center transition-colors',
                  isCorrect && 'border-success/60 bg-success/10 text-success',
                  isWrong && 'border-destructive/60 bg-destructive/10 text-destructive',
                  !isCorrect && !isWrong && picked === null && 'hover:bg-muted',
                )}
              >
                <span className="display-text block text-2xl font-bold">{t.mark}</span>
                <span className="mt-1 block text-[10px] uppercase tracking-wider text-muted-foreground">
                  {t.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
      <Button size="lg" block disabled={picked === null} onClick={onContinue}>
        Continuer
      </Button>
    </div>
  );
}
