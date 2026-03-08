export const ONBOARDING_STEPS = [
  'welcome',
  'level',
  'goal',
  'travel',
  'city',
  'style',
  'name',
  'ready',
] as const;

export type OnboardingStep = (typeof ONBOARDING_STEPS)[number];

export function nextStep(current: OnboardingStep): OnboardingStep | null {
  const i = ONBOARDING_STEPS.indexOf(current);
  return i >= 0 && i < ONBOARDING_STEPS.length - 1 ? ONBOARDING_STEPS[i + 1] ?? null : null;
}

export function prevStep(current: OnboardingStep): OnboardingStep | null {
  const i = ONBOARDING_STEPS.indexOf(current);
  return i > 0 ? ONBOARDING_STEPS[i - 1] ?? null : null;
}

export function stepIndex(step: OnboardingStep): number {
  return ONBOARDING_STEPS.indexOf(step);
}
