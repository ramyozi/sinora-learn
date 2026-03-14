'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useProfile } from '@sinora-learn/core';
import { Screen, ProgressBar, HStack } from '@sinora-learn/ui';
import { ONBOARDING_STEPS, nextStep, prevStep, stepIndex, type OnboardingStep } from './steps';
import { WelcomeStep } from './_components/WelcomeStep';
import { LevelStep } from './_components/LevelStep';
import { GoalStep } from './_components/GoalStep';
import { TravelStep } from './_components/TravelStep';
import { CityStep } from './_components/CityStep';
import { StyleStep } from './_components/StyleStep';
import { NameStep } from './_components/NameStep';
import { ReadyStep } from './_components/ReadyStep';

export default function OnboardingPage() {
  const router = useRouter();
  const { hydrate, hydrated, onboardingComplete, completeOnboarding } = useProfile();
  const [step, setStep] = useState<OnboardingStep>('welcome');

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (hydrated && onboardingComplete) router.replace('/home');
  }, [hydrated, onboardingComplete, router]);

  const goNext = () => {
    const n = nextStep(step);
    if (n) setStep(n);
  };
  const goBack = () => {
    const p = prevStep(step);
    if (p) setStep(p);
  };

  const finish = async () => {
    await completeOnboarding();
    router.replace('/home');
  };

  const progress = ((stepIndex(step) + 1) / ONBOARDING_STEPS.length) * 100;

  return (
    <Screen>
      <HStack className="mb-6" gap={3}>
        {step !== 'welcome' && (
          <button
            type="button"
            onClick={goBack}
            className="text-sm font-medium text-ink-500 hover:text-ink-700"
          >
            ← retour
          </button>
        )}
        <div className="flex-1">
          <ProgressBar value={progress} tone="brand" />
        </div>
        <span className="text-xs font-medium text-ink-500">
          {stepIndex(step) + 1}/{ONBOARDING_STEPS.length}
        </span>
      </HStack>

      <motion.div
        key={step}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex flex-1 flex-col"
      >
        {step === 'welcome' && <WelcomeStep onNext={goNext} />}
        {step === 'level' && <LevelStep onNext={goNext} />}
        {step === 'goal' && <GoalStep onNext={goNext} />}
        {step === 'travel' && <TravelStep onNext={goNext} />}
        {step === 'city' && <CityStep onNext={goNext} />}
        {step === 'style' && <StyleStep onNext={goNext} />}
        {step === 'name' && <NameStep onNext={goNext} />}
        {step === 'ready' && <ReadyStep onFinish={finish} />}
      </motion.div>
    </Screen>
  );
}
