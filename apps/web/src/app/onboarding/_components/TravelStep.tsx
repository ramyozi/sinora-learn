'use client';

import { useProfile } from '@sinora-learn/core';
import { Button } from '@/components/ui/button';
import { StepHeader } from './StepHeader';
import { ChoiceCard } from './ChoiceCard';

export function TravelStep({ onNext }: { onNext: () => void }) {
  const travelPlanned = useProfile((s) => s.travelPlanned);
  const setField = useProfile((s) => s.setField);

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-4">
        <StepHeader
          eyebrow="Étape 3"
          title="Un voyage en vue ?"
          subtitle="Cela m'aide à prioriser les phrases vraiment utiles."
        />
        <div className="flex flex-col gap-3">
          <ChoiceCard
            iconName="travel-yes"
            title="Oui, c'est prévu"
            description="Mode survie voyage prioritaire."
            selected={travelPlanned === true}
            onClick={() => void setField('travelPlanned', true)}
          />
          <ChoiceCard
            iconName="travel-no"
            title="Pas encore"
            description="J'apprends pour le plaisir et la culture."
            selected={travelPlanned === false}
            onClick={() => void setField('travelPlanned', false)}
          />
        </div>
      </div>
      <Button size="lg" block disabled={travelPlanned === null} onClick={onNext}>
        Continuer
      </Button>
    </div>
  );
}
