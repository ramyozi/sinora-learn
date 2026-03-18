'use client';

import { useProfile } from '@sinora-learn/core';
import { Button, VStack } from '@sinora-learn/ui';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

const CITIES = [
  { id: 'beijing', emoji: '🏯', name: 'Pékin', hint: 'Capitale, palais, hutongs.' },
  { id: 'shanghai', emoji: '🌆', name: 'Shanghai', hint: 'Néons, cosmopolite, bord du fleuve.' },
  { id: 'chengdu', emoji: '🐼', name: 'Chengdu', hint: 'Pandas, gastronomie, douceur de vivre.' },
  { id: 'xian', emoji: '🛕', name: "Xi'an", hint: 'Soldats de terre cuite, route de la soie.' },
  { id: 'hongkong', emoji: '🌃', name: 'Hong Kong', hint: 'Cantonais, gratte-ciels, marchés.' },
  { id: 'guilin', emoji: '🏞️', name: 'Guilin', hint: 'Pitons karstiques, rivière Li.' },
];

export function CityStep({ onNext }: { onNext: () => void }) {
  const city = useProfile((s) => s.favoriteCity);
  const setField = useProfile((s) => s.setField);

  return (
    <VStack gap={5} className="flex-1 justify-between">
      <VStack gap={4}>
        <StepHeader
          eyebrow="Étape 4"
          title="Quelle ville te fait rêver ?"
          subtitle="On adaptera les exemples et certains scénarios."
        />
        <VStack gap={3}>
          {CITIES.map((c) => (
            <ChoiceCard
              key={c.id}
              emoji={c.emoji}
              title={c.name}
              description={c.hint}
              selected={city === c.id}
              onClick={() => void setField('favoriteCity', c.id)}
              accent="jade"
            />
          ))}
        </VStack>
      </VStack>
      <Button size="lg" block disabled={!city} onClick={onNext}>
        Continuer
      </Button>
    </VStack>
  );
}
