'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Sparkles, Star } from 'lucide-react';
import { stats as srsStats, useProfile, useProgression, levelFromXp } from '@sinora-learn/core';
import { LESSONS, DIALOGUES } from '@sinora-learn/content';
import { Card, HStack, Mascot, Pill, ProgressBar, VStack } from '@sinora-learn/ui';

export default function HomePage() {
  const name = useProfile((s) => s.displayName);
  const goal = useProfile((s) => s.dailyGoalMinutes);
  const { xp, streak, completedLessons } = useProgression();
  const [due, setDue] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    srsStats().then((s) => {
      if (!cancelled) setDue(s.dueNow);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const lvl = levelFromXp(xp);
  const greeting = greetingFor(new Date());
  const nextLesson = LESSONS.find((l) => !completedLessons.includes(l.id)) ?? LESSONS[0];
  const featuredDialogue = DIALOGUES[0];

  return (
    <div className="px-5 pt-[calc(var(--safe-top)+1.25rem)]">
      <header className="mb-6 flex items-end justify-between">
        <VStack gap={1}>
          <span className="text-sm font-medium text-ink-500">{greeting}</span>
          <h1 className="display-text text-3xl font-bold text-ink-900">
            {name ?? '你好'}
          </h1>
        </VStack>
        <Mascot mood={streak >= 3 ? 'happy' : 'idle'} size={80} withShadow={false} />
      </header>

      <Card tone="brand" className="overflow-hidden">
        <HStack className="justify-between">
          <VStack gap={1}>
            <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Niveau {lvl.level}
            </span>
            <p className="display-text text-2xl font-bold">{xp} XP</p>
          </VStack>
          <HStack gap={2}>
            <Pill tone="gold" icon={<Flame size={12} />}>
              {streak} j
            </Pill>
          </HStack>
        </HStack>
        <div className="mt-4">
          <ProgressBar value={lvl.intoLevel} max={lvl.needed} tone="gold" />
          <p className="mt-1 text-xs text-white/80">
            {lvl.needed - lvl.intoLevel} XP avant le niveau {lvl.level + 1}
          </p>
        </div>
      </Card>

      <section className="mt-7">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-500">
          À faire maintenant
        </h2>

        <VStack gap={3}>
          {due > 0 && (
            <Link href="/review" className="block">
              <Card tone="jade" interactive className="!p-4">
                <HStack className="justify-between">
                  <VStack gap={1}>
                    <HStack gap={2}>
                      <Sparkles size={16} />
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                        Révisions du jour
                      </span>
                    </HStack>
                    <p className="text-lg font-bold">{due} carte{due > 1 ? 's' : ''} à revoir</p>
                  </VStack>
                  <ArrowRight size={20} />
                </HStack>
              </Card>
            </Link>
          )}

          {nextLesson && (
            <Link href={`/lessons/${nextLesson.slug}`} className="block">
              <Card tone={nextLesson.tone} interactive className="!p-4">
                <HStack className="justify-between">
                  <VStack gap={1}>
                    <HStack gap={2}>
                      <span className="text-xl">{nextLesson.emoji}</span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                        Leçon recommandée
                      </span>
                    </HStack>
                    <p className="text-lg font-bold">{nextLesson.title}</p>
                    <p className="text-sm text-white/80">{nextLesson.subtitle}</p>
                  </VStack>
                  <ArrowRight size={20} />
                </HStack>
              </Card>
            </Link>
          )}

          <Link href={`/dialogues/${featuredDialogue!.slug}`} className="block">
            <Card tone="ink" interactive className="!p-4">
              <HStack className="justify-between">
                <VStack gap={1}>
                  <HStack gap={2}>
                    <span className="text-xl">{featuredDialogue!.emoji}</span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                      Scénario immersif
                    </span>
                  </HStack>
                  <p className="text-lg font-bold">{featuredDialogue!.title}</p>
                  <p className="text-sm text-white/70">{featuredDialogue!.subtitle}</p>
                </VStack>
                <ArrowRight size={20} />
              </HStack>
            </Card>
          </Link>
        </VStack>
      </section>

      <section className="mt-8">
        <HStack className="mb-3 justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500">
            Cap journalier
          </h2>
          {goal && <Pill tone="brand">{goal} min</Pill>}
        </HStack>
        <Card>
          <VStack gap={3}>
            <p className="text-sm text-ink-700">
              {streak === 0
                ? 'Commence aujourd\'hui pour lancer ton premier streak.'
                : `Tu es sur un streak de ${streak} jour${streak > 1 ? 's' : ''}. Continue.`}
            </p>
            <HStack gap={1}>
              {[...Array(7)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                  className={`h-2 flex-1 rounded-pill ${i < Math.min(streak, 7) ? 'bg-brand-500' : 'bg-ink-200'}`}
                />
              ))}
            </HStack>
          </VStack>
        </Card>
      </section>

      <section className="mt-8">
        <HStack className="mb-3 justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500">
            Toutes les leçons
          </h2>
          <Link href="/lessons" className="text-xs font-semibold text-brand-600">
            voir tout →
          </Link>
        </HStack>
        <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 scroll-x-stealth">
          {LESSONS.slice(0, 6).map((l) => (
            <Link
              key={l.id}
              href={`/lessons/${l.slug}`}
              className="snap-start"
            >
              <Card
                tone={l.tone}
                interactive
                className="!flex h-32 w-40 flex-col justify-between !p-4"
              >
                <span className="text-2xl">{l.emoji}</span>
                <VStack gap={0}>
                  <span className="text-sm font-bold leading-tight">{l.title}</span>
                  {completedLessons.includes(l.id) && (
                    <Star size={12} className="mt-1 text-white/80" />
                  )}
                </VStack>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function greetingFor(d: Date): string {
  const h = d.getHours();
  if (h < 5) return 'Bonsoir';
  if (h < 12) return 'Bon matin';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}
