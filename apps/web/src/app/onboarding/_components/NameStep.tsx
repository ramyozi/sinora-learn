'use client';

import { useProfile } from '@sinora-learn/core';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { StepHeader } from './StepHeader';

export function NameStep({ onNext }: { onNext: () => void }) {
  const name = useProfile((s) => s.displayName);
  const setField = useProfile((s) => s.setField);

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-4">
        <StepHeader
          eyebrow="Étape 6"
          title="Comment puis-je t'appeler ?"
          subtitle="Optionnel. C'est juste pour rendre les messages plus personnels."
        />
        <div className="flex flex-col gap-2">
          <Label htmlFor="display-name">Prénom</Label>
          <Input
            id="display-name"
            type="text"
            value={name ?? ''}
            onChange={(e) => void setField('displayName', e.target.value || null)}
            placeholder="Ton prénom"
            maxLength={32}
            autoComplete="given-name"
          />
        </div>
      </div>
      <Button size="lg" block onClick={onNext}>
        Continuer
      </Button>
    </div>
  );
}
