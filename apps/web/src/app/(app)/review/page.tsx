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
import { Button, Card, HStack, Mascot, ProgressBar, VStack } from '@sinora-learn/ui';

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
      <div className="flex min-h-[100dvh] items-center justify-center">
        <div className="h-10 w-10 animate-pulse rounded-full bg-brand-300" />
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center px-5 text-center">
        <Mascot mood="happy" size={160} />
        <h1 className="display-text mt-4 text-2xl font-bold text-ink-900">
          Aucune révision pour l'instant
        </h1>
        <p className="mt-2 text-sm text-ink-500">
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
      <div className="flex min-h-[100dvh] flex-col items-center justify-center px-5 text-center">
        <Mascot mood="cheer" size={180} />
        <h1 className="display-text mt-4 text-3xl font-bold text-ink-900">Révisions faites.</h1>
        <p className="mt-2 text-sm text-ink-600">
          {reviewed} carte{reviewed > 1 ? 's' : ''} revues. +{reviewed * 2} XP
        </p>
        <Button className="mt-6" onClick={() => router.push('/home')}>
          Retour à l'accueil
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
    <div className="flex min-h-[100dvh] flex-col px-5 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1.25rem)]">
      <header className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="fermer"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink-600 ring-1 ring-ink-200"
        >
          <X size={18} />
        </button>
        <div className="flex-1">
          <ProgressBar value={index} max={cards.length} tone="jade" />
        </div>
        <span className="text-xs font-medium text-ink-500">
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
          <Card padded className="flex flex-1 flex-col items-center justify-center text-center !py-12">
            <p className="hanzi-text text-7xl font-bold text-ink-900">{word.hanzi}</p>
            <p className="mt-3 text-2xl text-brand-600">{word.pinyin}</p>
            <button
              type="button"
              onClick={() => speechOk && speak(word.hanzi)}
              className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-200"
              aria-label="écouter"
            >
              <Volume2 size={16} />
            </button>
            {revealed && (
              <motion.p
                key="t"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-6 text-lg font-semibold text-ink-800"
              >
                {word.translation}
              </motion.p>
            )}
          </Card>

          {!revealed ? (
            <Button size="lg" block onClick={() => setRevealed(true)}>
              Voir la réponse
            </Button>
          ) : (
            <VStack gap={2}>
              <HStack gap={2}>
                <Button variant="secondary" block onClick={() => grade('again')}>
                  Encore
                </Button>
                <Button variant="ghost" block onClick={() => grade('hard')}>
                  Dur
                </Button>
              </HStack>
              <HStack gap={2}>
                <Button variant="jade" block onClick={() => grade('good')}>
                  Bien
                </Button>
                <Button variant="gold" block onClick={() => grade('easy')}>
                  Facile
                </Button>
              </HStack>
            </VStack>
          )}
      </motion.div>
    </div>
  );
}
