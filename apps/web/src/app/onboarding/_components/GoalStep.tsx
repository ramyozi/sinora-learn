'use client';

import { useProfile, type DailyGoal } from '@sinora-learn/core';
import { Button, VStack } from '@sinora-learn/ui';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

const OPTIONS: Array<{ value: DailyGoal; emoji: string; title: string; description: string }> = [
  { value: 5, emoji: '☕', title: '5 minutes', description: 'Le minimum, mais tenu.' },
  { value: 10, emoji: '🌤️', title: '10 minutes', description: 'Rythme confortable.' },
  { value: 15, emoji: '🔥', title: '15 minutes', description: 'Progression solide.' },
  { value: 25, emoji: '🏔️', title: '25 minutes', description: 'On vise haut.' },
];

export function GoalStep({ onNext }: { onNext: () => void }) {
  const goal = useProfile((s) => s.dailyGoalMinutes);
  const setField = useProfile((s) => s.setField);

  return (
    <VStack gap={5} className="flex-1 justify-between">
      <VStack gap={4}>
        <StepHeader
          eyebrow="Étape 2"
          title="Combien de minutes par jour ?"
          subtitle="Mieux vaut peu et régulier. Tu pourras changer plus tard."
        />
        <VStack gap={3}>
          {OPTIONS.map((opt) => (
            <ChoiceCard
              key={opt.value}
              emoji={opt.emoji}
              title={opt.title}
              description={opt.description}
              selected={goal === opt.value}
              onClick={() => void setField('dailyGoalMinutes', opt.value)}
              accent="gold"
            />
          ))}
        </VStack>
      </VStack>
      <Button size="lg" block disabled={!goal} onClick={onNext}>
        Continuer
      </Button>
    </VStack>
  );
}
