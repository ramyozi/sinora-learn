'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Volume2, X } from 'lucide-react';
import {
  dueCards,
  isSpeechAvailable,
  review as srsReview,
  speak,
  useProgression,
  type SrsCard,
} from '@sinora-learn/core';
import { WORDS_BY_ID } from '@sinora-learn/content';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RiveMascotte } from '@/components/rive/RiveMascotte';

export default function ReviewPage() {
  const router = useRouter();
  const [cards, setCards] = useState<SrsCard[] | null>(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const addXp = useProgression((s) => s.addXp);
  const touchStreak = useProgression((s) => s.touchStreak);

  useEffect(() => {
    let cancelled = false;
    dueCards().then((c) => {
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
          Aucune révision pour l&apos;instant
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Tes prochaines cartes apparaîtront ici quand elles seront dues.
        </p>
        <Button className="mt-6" onClick={() => router.push('/home')}>
          Retour
        </Button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <RiveMascotte mood="cheer" size={180} />
        <h1 className="display-text mt-4 text-3xl font-bold text-foreground">
          Révisions faites.
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {reviewed} carte{reviewed > 1 ? 's' : ''} revues. +{reviewed * 2} XP
        </p>
        <Button className="mt-6" onClick={() => router.push('/home')}>
          Retour à l&apos;accueil
        </Button>
      </div>
    );
  }

  async function grade(g: 'again' | 'hard' | 'good' | 'easy') {
    if (!current) return;
    await srsReview(current.wordId, g);
    setReviewed((r) => r + 1);
    const nextIdx = index + 1;
    if (nextIdx >= cards!.length) {
      await addXp(reviewed * 2 + 2);
      await touchStreak();
      setDone(true);
    } else {
      setIndex(nextIdx);
      setRevealed(false);
    }
  }

  const word = current ? WORDS_BY_ID[current.wordId] : null;
  if (!word) return null;
  const speechOk = isSpeechAvailable();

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
        key={current!.wordId + (revealed ? '-r' : '')}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="flex flex-1 flex-col justify-between"
      >
        <Card className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
          <p className="hanzi-text text-6xl font-bold text-foreground sm:text-7xl">{word.hanzi}</p>
          <p className="mt-3 text-2xl text-primary">{word.pinyin}</p>
          <Button
            variant="outline"
            size="icon"
            className="mt-4"
            onClick={() => speechOk && speak(word.hanzi)}
            aria-label="Écouter"
          >
            <Volume2 size={16} />
          </Button>
          {revealed && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-6 text-lg font-semibold text-foreground"
            >
              {word.translation}
            </motion.p>
          )}
        </Card>

        {!revealed ? (
          <Button size="lg" block className="mt-4" onClick={() => setRevealed(true)}>
            Voir la réponse
          </Button>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="outline" block onClick={() => grade('again')}>
              Encore
            </Button>
            <Button variant="ghost" block onClick={() => grade('hard')}>
              Dur
            </Button>
            <Button variant="accent" block onClick={() => grade('good')}>
              Bien
            </Button>
            <Button variant="default" block onClick={() => grade('easy')}>
              Facile
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
