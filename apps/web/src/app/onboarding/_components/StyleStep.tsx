'use client';

import { useProfile, type LearnerStyle } from '@sinora-learn/core';
import { Button } from '@/components/ui/button';
import type { IconName } from '@/components/ui/app-icon';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

const OPTIONS: Array<{
  value: LearnerStyle;
  icon: IconName;
  title: string;
  description: string;
}> = [
  {
    value: 'casual',
    icon: 'style-casual',
    title: 'Détente',
    description: 'Court, ludique, sans pression.',
  },
  {
    value: 'serious',
    icon: 'style-serious',
    title: 'Sérieux',
    description: 'Je veux progresser pour de vrai.',
  },
  {
    value: 'travel-focused',
    icon: 'style-travel',
    title: 'Voyage avant tout',
    description: "Que l'utile, que du concret.",
  },
];

export function StyleStep({ onNext }: { onNext: () => void }) {
  const style = useProfile((s) => s.style);
  const setField = useProfile((s) => s.setField);

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-4">
        <StepHeader
          eyebrow="Étape 5"
          title="Quel style d'apprentissage ?"
          subtitle="Ça oriente le ton, pas le contenu."
        />
        <div className="flex flex-col gap-3">
          {OPTIONS.map((opt) => (
            <ChoiceCard
              key={opt.value}
              iconName={opt.icon}
              title={opt.title}
              description={opt.description}
              selected={style === opt.value}
              onClick={() => void setField('style', opt.value)}
            />
          ))}
        </div>
      </div>
      <Button size="lg" block disabled={!style} onClick={onNext}>
        Continuer
      </Button>
    </div>
  );
}
