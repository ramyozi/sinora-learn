'use client';

import { useProfile, type LearnerLevel } from '@sinora-learn/core';
import { Button } from '@/components/ui/button';
import type { IconName } from '@/components/ui/app-icon';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

const OPTIONS: Array<{
  value: LearnerLevel;
  icon: IconName;
  title: string;
  description: string;
}> = [
  {
    value: 'discover',
    icon: 'discover',
    title: 'Je découvre',
    description: 'Premier contact avec le chinois.',
  },
  {
    value: 'know-basics',
    icon: 'basics',
    title: 'Quelques bases',
    description: 'Je connais bonjour, merci, peut-être les chiffres.',
  },
  {
    value: 'rebuilding',
    icon: 'rebuilding',
    title: 'Je reprends',
    description: "J'avais commencé, j'aimerais réactiver.",
  },
];

export function LevelStep({ onNext }: { onNext: () => void }) {
  const level = useProfile((s) => s.level);
  const setField = useProfile((s) => s.setField);

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-4">
        <StepHeader
          eyebrow="Étape 1"
          title="Où en es-tu ?"
          subtitle="Aucune mauvaise réponse. On adapte le rythme."
        />
        <div className="flex flex-col gap-3">
          {OPTIONS.map((opt) => (
            <ChoiceCard
              key={opt.value}
              iconName={opt.icon}
              title={opt.title}
              description={opt.description}
              selected={level === opt.value}
              onClick={() => void setField('level', opt.value)}
            />
          ))}
        </div>
      </div>
      <Button size="lg" block disabled={!level} onClick={onNext}>
        Continuer
      </Button>
    </div>
  );
}
