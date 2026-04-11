'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { useProgression } from '@sinora-learn/core';
import { LESSONS } from '@sinora-learn/content';
import { Card, HStack, Pill, VStack } from '@sinora-learn/ui';

export default function LessonsPage() {
  const completed = useProgression((s) => s.completedLessons);

  return (
    <div className="px-5 pt-[calc(var(--safe-top)+1.25rem)]">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-ink-900">Leçons</h1>
        <p className="mt-1 text-sm text-ink-500">
          Phrases utiles, regroupées par contexte de voyage.
        </p>
      </header>

      <VStack gap={3}>
        {LESSONS.map((l) => {
          const done = completed.includes(l.id);
          return (
            <Link key={l.id} href={`/lessons/${l.slug}`} className="block">
              <Card tone={l.tone} interactive>
                <HStack className="justify-between">
                  <VStack gap={1}>
                    <HStack gap={2}>
                      <span className="text-xl">{l.emoji}</span>
                      <Pill tone={done ? 'gold' : 'neutral'} className="!bg-white/20 !text-white">
                        {l.wordIds.length} mots · {l.xpReward} XP
                      </Pill>
                    </HStack>
                    <p className="text-lg font-bold leading-tight">{l.title}</p>
                    <p className="text-sm text-white/80">{l.subtitle}</p>
                  </VStack>
                  {done && (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                      <Check size={18} />
                    </span>
                  )}
                </HStack>
              </Card>
            </Link>
          );
        })}
      </VStack>
    </div>
  );
}
