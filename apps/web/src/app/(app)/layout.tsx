'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useProfile, useProgression } from '@sinora-learn/core';
import { AppShell } from '@/components/AppShell';

export default function AppGroupLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { hydrate: hydrateProfile, hydrated, onboardingComplete } = useProfile();
  const hydrateProgression = useProgression((s) => s.hydrate);

  useEffect(() => {
    void hydrateProfile();
    void hydrateProgression();
  }, [hydrateProfile, hydrateProgression]);

  useEffect(() => {
    if (hydrated && !onboardingComplete) router.replace('/onboarding');
  }, [hydrated, onboardingComplete, router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-background">
        <div className="h-10 w-10 animate-pulse rounded-full bg-primary/60" />
      </div>
    );
  }

  return <AppShell>{children}</AppShell>;
}
