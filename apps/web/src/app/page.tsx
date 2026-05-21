'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useProfile } from '@sinora-learn/core';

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
    <main className="flex min-h-[100dvh] items-center justify-center bg-background">
      <div className="h-12 w-12 animate-pulse rounded-full bg-primary/60" />
    </main>
  );
}
