'use client';

import { CULTURE_CARDS } from '@sinora-learn/content';
import { Card, VStack } from '@sinora-learn/ui';

export default function CulturePage() {
  return (
    <div className="px-5 pt-[calc(var(--safe-top)+1.25rem)]">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-ink-900">Culture & voyage</h1>
        <p className="mt-1 text-sm text-ink-500">
          Le contexte derrière les mots. Le petit savoir qui change tout sur place.
        </p>
      </header>
      <VStack gap={3}>
        {CULTURE_CARDS.map((c) => (
          <Card key={c.id}>
            <div className="mb-2 text-3xl">{c.emoji}</div>
            <h2 className="display-text text-lg font-bold text-ink-900">{c.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-ink-700">{c.body}</p>
          </Card>
        ))}
      </VStack>
    </div>
  );
}
