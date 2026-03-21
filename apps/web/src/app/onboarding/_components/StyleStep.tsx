'use client';

import { useProfile, type LearnerStyle } from '@sinora-learn/core';
import { Button, VStack } from '@sinora-learn/ui';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

const OPTIONS: Array<{ value: LearnerStyle; emoji: string; title: string; description: string }> = [
  {
    value: 'casual',
    emoji: '🎮',
    title: 'Détente',
    description: 'Court, ludique, sans pression.',
  },
  {
    value: 'serious',
    emoji: '📚',
    title: 'Sérieux',
    description: 'Je veux progresser pour de vrai.',
  },
  {
    value: 'travel-focused',
    emoji: '🧳',
    title: 'Voyage avant tout',
    description: "Que l'utile, que du concret.",
  },
];

export function StyleStep({ onNext }: { onNext: () => void }) {
  const style = useProfile((s) => s.style);
  const setField = useProfile((s) => s.setField);

  return (
    <VStack gap={5} className="flex-1 justify-between">
      <VStack gap={4}>
        <StepHeader
          eyebrow="Étape 5"
          title="Quel style d'apprentissage ?"
          subtitle="Ça oriente le ton, pas le contenu."
        />
        <VStack gap={3}>
          {OPTIONS.map((opt) => (
            <ChoiceCard
              key={opt.value}
              emoji={opt.emoji}
              title={opt.title}
              description={opt.description}
              selected={style === opt.value}
              onClick={() => void setField('style', opt.value)}
              accent="gold"
            />
          ))}
        </VStack>
      </VStack>
      <Button size="lg" block disabled={!style} onClick={onNext}>
        Continuer
      </Button>
    </VStack>
  );
}
