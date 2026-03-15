'use client';

import { useProfile, type LearnerLevel } from '@sinora-learn/core';
import { Button, VStack } from '@sinora-learn/ui';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

const OPTIONS: Array<{ value: LearnerLevel; emoji: string; title: string; description: string }> = [
  {
    value: 'discover',
    emoji: '🌱',
    title: 'Je découvre',
    description: 'Premier contact avec le chinois.',
  },
  {
    value: 'know-basics',
    emoji: '🧭',
    title: 'Quelques bases',
    description: 'Je connais bonjour, merci, peut-être les chiffres.',
  },
  {
    value: 'rebuilding',
    emoji: '🔄',
    title: 'Je reprends',
    description: "J'avais commencé, j'aimerais réactiver.",
  },
];

export function LevelStep({ onNext }: { onNext: () => void }) {
  const level = useProfile((s) => s.level);
  const setField = useProfile((s) => s.setField);

  return (
    <VStack gap={5} className="flex-1 justify-between">
      <VStack gap={4}>
        <StepHeader
          eyebrow="Étape 1"
          title="Où en es-tu ?"
          subtitle="Aucune mauvaise réponse. On adapte le rythme."
        />
        <VStack gap={3}>
          {OPTIONS.map((opt) => (
            <ChoiceCard
              key={opt.value}
              emoji={opt.emoji}
              title={opt.title}
              description={opt.description}
              selected={level === opt.value}
              onClick={() => void setField('level', opt.value)}
            />
          ))}
        </VStack>
      </VStack>
      <Button size="lg" block disabled={!level} onClick={onNext}>
        Continuer
      </Button>
    </VStack>
  );
}
