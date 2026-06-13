'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  dueWritingCards,
  reviewWriting,
  useProgression,
  type WritingCard,
  type WritingScoreSummary,
} from '@sinora-learn/core';
import { HSK1_BY_ID } from '@sinora-learn/content';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { WritingPad } from '@/components/writing';
import { HanziText, SpeakButton } from '@/components/tts';
import { RiveMascotte } from '@/components/rive/RiveMascotte';

export default function WritingReviewPage() {
  const router = useRouter();
  const [cards, setCards] = useState<WritingCard[] | null>(null);
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const addXp = useProgression((s) => s.addXp);
  const touchStreak = useProgression((s) => s.touchStreak);

  useEffect(() => {
    let cancelled = false;
    dueWritingCards().then((c) => {
      if (!cancelled) setCards(c);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const current = useMemo(() => {
    if (!cards) return null;
    return cards[index] ?? null;
  }, [cards, index]);

  if (cards === null) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-pulse rounded-full bg-primary/60" />
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <RiveMascotte mood="happy" size={160} />
        <h1 className="display-text mt-4 text-2xl font-bold text-foreground">
          Aucune révision d&apos;écriture pour l&apos;instant
        </h1>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Pratique de nouveaux caractères ; leurs cartes reviendront quand il faudra les retracer.
        </p>
        <Button className="mt-6" onClick={() => router.push('/learn/writing')}>
          Voir les caractères
        </Button>
      </div>
    );
  }

  if (done) {
    const avg = reviewed > 0 ? Math.round(totalScore / reviewed) : 0;
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <RiveMascotte mood="cheer" size={180} />
        <h1 className="display-text mt-4 text-3xl font-bold text-foreground">Session terminée.</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {reviewed} caractère{reviewed > 1 ? 's' : ''} retracé{reviewed > 1 ? 's' : ''} · précision moyenne {avg}%
        </p>
        <Button className="mt-6" onClick={() => router.push('/learn/writing')}>
          Retour à l&apos;écriture
        </Button>
      </div>
    );
  }

  const card = current?.characterId ? HSK1_BY_ID[current.characterId] : null;
  if (!card || !current) return null;

  async function handleScore(s: WritingScoreSummary) {
    await reviewWriting(current!.characterId, { score: s.score });
    setReviewed((r) => r + 1);
    setTotalScore((t) => t + s.score);
    const xp = Math.max(2, Math.round(s.score / 10));
    await addXp(xp);
    const nextIdx = index + 1;
    if (nextIdx >= cards!.length) {
      await touchStreak();
      setDone(true);
    } else {
      // Petite pause pour laisser voir le score, puis caractère suivant.
      setTimeout(() => setIndex(nextIdx), 1400);
    }
  }

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col px-5 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1.25rem)] md:px-0 md:py-10">
      <header className="mb-4 flex items-center gap-3">
        <Button variant="outline" size="icon" onClick={() => router.back()} aria-label="Quitter">
          <X size={18} />
        </Button>
        <div className="flex-1">
          <Progress value={index} max={cards.length} tone="success" />
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {index + 1}/{cards.length}
        </span>
      </header>

      <motion.div
        key={current.characterId}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="flex flex-1 flex-col gap-4"
      >
        <Card className="p-5">
          <div className="flex flex-col items-center gap-1 text-center">
            <HanziText text={card.hanzi} as="p" className="text-5xl font-bold text-foreground" />
            <p className="text-base text-primary">{card.pinyin}</p>
            <p className="text-xs text-muted-foreground">{card.meaning}</p>
            <SpeakButton text={card.hanzi} size="sm" variant="outline" label="Écouter" className="mt-2" />
          </div>
        </Card>

        <WritingPad character={card.hanzi} onScore={handleScore} />
      </motion.div>
    </div>
  );
}
