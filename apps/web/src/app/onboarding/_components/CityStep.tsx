'use client';

import { useProfile } from '@sinora-learn/core';
import { Button } from '@/components/ui/button';
import type { IconName } from '@/components/ui/app-icon';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

const CITIES: Array<{ id: string; icon: IconName; name: string; hint: string }> = [
  { id: 'beijing', icon: 'city-beijing', name: 'Pékin', hint: 'Capitale, palais, hutongs.' },
  { id: 'shanghai', icon: 'city-shanghai', name: 'Shanghai', hint: 'Néons, cosmopolite, bord du fleuve.' },
  { id: 'chengdu', icon: 'city-chengdu', name: 'Chengdu', hint: 'Pandas, gastronomie, douceur de vivre.' },
  { id: 'xian', icon: 'city-xian', name: "Xi'an", hint: 'Soldats de terre cuite, route de la soie.' },
  { id: 'hongkong', icon: 'city-hongkong', name: 'Hong Kong', hint: 'Cantonais, gratte-ciels, marchés.' },
  { id: 'guilin', icon: 'city-guilin', name: 'Guilin', hint: 'Pitons karstiques, rivière Li.' },
];

export function CityStep({ onNext }: { onNext: () => void }) {
  const city = useProfile((s) => s.favoriteCity);
  const setField = useProfile((s) => s.setField);

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-4">
        <StepHeader
          eyebrow="Étape 4"
          title="Quelle ville te fait rêver ?"
          subtitle="On adaptera les exemples et certains scénarios."
        />
        <div className="flex flex-col gap-3">
          {CITIES.map((c) => (
            <ChoiceCard
              key={c.id}
              iconName={c.icon}
              title={c.name}
              description={c.hint}
              selected={city === c.id}
              onClick={() => void setField('favoriteCity', c.id)}
            />
          ))}
        </div>
      </div>
      <Button size="lg" block disabled={!city} onClick={onNext}>
        Continuer
      </Button>
    </div>
  );
}
