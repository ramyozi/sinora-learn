'use client';

import { useProfile, type DailyGoal } from '@sinora-learn/core';
import { Button } from '@/components/ui/button';
import type { IconName } from '@/components/ui/app-icon';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

const OPTIONS: Array<{
  value: DailyGoal;
  icon: IconName;
  title: string;
  description: string;
}> = [
  { value: 5, icon: 'minutes-low', title: '5 minutes', description: 'Le minimum, mais tenu.' },
  { value: 10, icon: 'minutes-medium', title: '10 minutes', description: 'Rythme confortable.' },
  { value: 15, icon: 'minutes-high', title: '15 minutes', description: 'Progression solide.' },
  { value: 25, icon: 'minutes-pro', title: '25 minutes', description: 'On vise haut.' },
];

export function GoalStep({ onNext }: { onNext: () => void }) {
  const goal = useProfile((s) => s.dailyGoalMinutes);
  const setField = useProfile((s) => s.setField);

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-4">
        <StepHeader
          eyebrow="Étape 2"
          title="Combien de minutes par jour ?"
          subtitle="Mieux vaut peu et régulier. Tu pourras changer plus tard."
        />
        <div className="flex flex-col gap-3">
          {OPTIONS.map((opt) => (
            <ChoiceCard
              key={opt.value}
              iconName={opt.icon}
              title={opt.title}
              description={opt.description}
              selected={goal === opt.value}
              onClick={() => void setField('dailyGoalMinutes', opt.value)}
            />
          ))}
        </div>
      </div>
      <Button size="lg" block disabled={!goal} onClick={onNext}>
        Continuer
      </Button>
    </div>
  );
}
