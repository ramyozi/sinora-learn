'use client';

import { useProfile } from '@sinora-learn/core';
import { Button, VStack } from '@sinora-learn/ui';
import { StepHeader } from './StepHeader';

export function NameStep({ onNext }: { onNext: () => void }) {
  const name = useProfile((s) => s.displayName);
  const setField = useProfile((s) => s.setField);

  return (
    <VStack gap={5} className="flex-1 justify-between">
      <VStack gap={4}>
        <StepHeader
          eyebrow="Étape 6"
          title="Comment puis-je t'appeler ?"
          subtitle="Optionnel. C'est juste pour rendre les messages plus personnels."
        />
        <input
          type="text"
          value={name ?? ''}
          onChange={(e) => void setField('displayName', e.target.value || null)}
          placeholder="Ton prénom"
          maxLength={32}
          className="w-full rounded-card bg-white px-5 py-4 text-lg ring-1 ring-ink-200 placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-brand-400"
        />
      </VStack>
      <Button size="lg" block onClick={onNext}>
        Continuer
      </Button>
    </VStack>
  );
}
