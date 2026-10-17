'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { FillBlankQuestion } from '@sinora-learn/core';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SpeakButton } from '@/components/tts';
import { cn } from '@/lib/utils';

interface Props {
  question: FillBlankQuestion;
  onAnswer: (choice: string, correct: boolean) => void;
  onContinue: () => void;
}

export function FillBlankQuestionView({ question, onAnswer, onContinue }: Props) {
  const [picked, setPicked] = useState<string | null>(null);

  function handlePick(opt: string) {
    if (picked !== null) return;
    setPicked(opt);
    onAnswer(opt, opt === question.correct);
  }

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {question.prompt}
        </p>
        <Card className="px-6 py-8">
          <p className="hanzi-text text-2xl font-semibold leading-relaxed text-foreground sm:text-3xl">
            {question.segments.map((segment, i) =>
              segment === '___' ? (
                <span
                  key={i}
                  className="mx-1 inline-block min-w-[2ch] rounded border-2 border-dashed border-primary/60 bg-primary/10 px-2 align-middle text-primary"
                  aria-label="mot à compléter"
                >
                  {picked ?? '  '}
                </span>
              ) : (
                <span key={i}>{segment}</span>
              ),
            )}
          </p>
          <p className="mt-3 text-sm text-primary">{question.pinyin}</p>
          <p className="mt-1 text-xs text-muted-foreground">{question.translation}</p>
        </Card>
        <div className="grid grid-cols-2 gap-2">
          {question.options.map((opt) => {
            const isPicked = picked === opt;
            const isCorrect = picked !== null && opt === question.correct;
            const isWrong = isPicked && opt !== question.correct;
            return (
              <motion.button
                key={opt}
                type="button"
                whileTap={picked === null ? { scale: 0.95 } : undefined}
                disabled={picked !== null}
                onClick={() => handlePick(opt)}
                className={cn(
                  'flex items-center justify-between gap-2 rounded-lg border bg-card px-4 py-4 text-left transition-colors',
                  isCorrect && 'border-success/60 bg-success/10 text-success',
                  isWrong && 'border-destructive/60 bg-destructive/10 text-destructive',
                  !isCorrect && !isWrong && picked === null && 'hover:bg-muted',
                )}
              >
                <span className="text-lg font-semibold">{opt}</span>
                <SpeakButton
                  text={opt}
                  size="sm"
                  variant="ghost"
                  className="shrink-0"
                  label=""
                />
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
