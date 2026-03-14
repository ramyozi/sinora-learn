import { VStack } from '@sinora-learn/ui';

interface StepHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function StepHeader({ eyebrow, title, subtitle }: StepHeaderProps) {
  return (
    <VStack gap={2} className="mb-6">
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
          {eyebrow}
        </span>
      )}
      <h2 className="display-text text-3xl font-bold leading-tight text-ink-900">{title}</h2>
      {subtitle && <p className="text-base text-ink-600">{subtitle}</p>}
    </VStack>
  );
}
