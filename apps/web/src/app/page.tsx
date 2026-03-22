'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useProfile } from '@sinora-learn/core';
import { Screen } from '@sinora-learn/ui';

export default function HomePage() {
  const router = useRouter();
  const { hydrate, hydrated, onboardingComplete } = useProfile();

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated) return;
    router.replace(onboardingComplete ? '/home' : '/onboarding');
  }, [hydrated, onboardingComplete, router]);

  return (
    <Screen>
      <div className="flex flex-1 items-center justify-center">
        <div className="h-12 w-12 animate-pulse rounded-full bg-brand-300" />
      </div>
    </Screen>
  );
}
