'use client';

import { useProfile } from '@sinora-learn/core';
import { Button, VStack } from '@sinora-learn/ui';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

export function TravelStep({ onNext }: { onNext: () => void }) {
  const travelPlanned = useProfile((s) => s.travelPlanned);
  const setField = useProfile((s) => s.setField);

  return (
    <VStack gap={5} className="flex-1 justify-between">
      <VStack gap={4}>
        <StepHeader
          eyebrow="Étape 3"
          title="Un voyage en vue ?"
          subtitle="Cela m'aide à prioriser les phrases vraiment utiles."
        />
        <VStack gap={3}>
          <ChoiceCard
            emoji="✈️"
            title="Oui, c'est prévu"
            description="Mode survie voyage prioritaire."
            selected={travelPlanned === true}
            onClick={() => void setField('travelPlanned', true)}
            accent="brand"
          />
          <ChoiceCard
            emoji="💭"
            title="Pas encore"
            description="J'apprends pour le plaisir et la culture."
            selected={travelPlanned === false}
            onClick={() => void setField('travelPlanned', false)}
            accent="jade"
          />
        </VStack>
      </VStack>
      <Button size="lg" block disabled={travelPlanned === null} onClick={onNext}>
        Continuer
      </Button>
    </VStack>
  );
}
