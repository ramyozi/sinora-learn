'use client';

import Link from 'next/link';
import { Check, Clock } from 'lucide-react';
import { useProgression } from '@sinora-learn/core';
import { DIALOGUES } from '@sinora-learn/content';
import { Card, HStack, Pill, VStack } from '@sinora-learn/ui';

export default function DialoguesPage() {
  const completed = useProgression((s) => s.completedDialogues);

  return (
    <div className="px-5 pt-[calc(var(--safe-top)+1.25rem)]">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-ink-900">Scénarios</h1>
        <p className="mt-1 text-sm text-ink-500">
          Des petites scènes pour t'entraîner à vraiment parler.
        </p>
      </header>
      <VStack gap={3}>
        {DIALOGUES.map((d) => {
          const done = completed.includes(d.id);
          return (
            <Link key={d.id} href={`/dialogues/${d.slug}`} className="block">
              <Card tone={d.tone} interactive>
                <HStack className="justify-between">
                  <VStack gap={1}>
                    <HStack gap={2}>
                      <span className="text-xl">{d.emoji}</span>
                      <Pill className="!bg-white/20 !text-white" icon={<Clock size={12} />}>
                        {d.estimatedMinutes} min
                      </Pill>
                    </HStack>
                    <p className="text-lg font-bold leading-tight">{d.title}</p>
                    <p className="text-sm text-white/80">{d.subtitle}</p>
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
