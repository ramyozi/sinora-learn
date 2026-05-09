'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  exportAll,
  importAll,
  type BackupBundle,
  useProfile,
  useProgression,
  levelFromXp,
} from '@sinora-learn/core';
import { Button, Card, HStack, Pill, VStack } from '@sinora-learn/ui';

export default function ProfilePage() {
  const router = useRouter();
  const name = useProfile((s) => s.displayName);
  const goal = useProfile((s) => s.dailyGoalMinutes);
  const city = useProfile((s) => s.favoriteCity);
  const style = useProfile((s) => s.style);
  const resetProfile = useProfile((s) => s.reset);
  const { xp, streak, completedLessons, completedDialogues } = useProgression();
  const resetProgression = useProgression((s) => s.reset);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const lvl = levelFromXp(xp);

  async function exportData() {
    setBusy(true);
    try {
      const bundle = await exportAll();
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sinora-learn-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setMsg('Sauvegarde téléchargée.');
    } finally {
      setBusy(false);
    }
  }

  async function importData(file: File) {
    setBusy(true);
    try {
      const text = await file.text();
      const bundle = JSON.parse(text) as BackupBundle;
      await importAll(bundle);
      setMsg('Sauvegarde restaurée. Rechargement…');
      setTimeout(() => window.location.reload(), 700);
    } catch {
      setMsg('Fichier invalide.');
    } finally {
      setBusy(false);
    }
  }

  async function fullReset() {
    if (!confirm('Tout effacer ? Cette action est irréversible.')) return;
    await resetProgression();
    await resetProfile();
    router.replace('/onboarding');
  }

  return (
    <div className="px-5 pt-[calc(var(--safe-top)+1.25rem)]">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-ink-900">Profil</h1>
        {name && <p className="mt-1 text-base text-ink-600">{name}</p>}
      </header>

      <Card tone="brand" className="mb-4">
        <VStack gap={2}>
          <HStack className="justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Niveau
            </span>
            <span className="display-text text-xl font-bold">{lvl.level}</span>
          </HStack>
          <HStack className="justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/70">XP</span>
            <span>{xp}</span>
          </HStack>
          <HStack className="justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Streak
            </span>
            <span>{streak} j</span>
          </HStack>
          <HStack className="justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Leçons
            </span>
            <span>{completedLessons.length} complétées</span>
          </HStack>
          <HStack className="justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Scénarios
            </span>
            <span>{completedDialogues.length} joués</span>
          </HStack>
        </VStack>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-500">
          Préférences
        </h2>
        <VStack gap={2}>
          <HStack className="justify-between">
            <span className="text-sm text-ink-600">Objectif quotidien</span>
            <Pill tone="brand">{goal ?? '—'} min</Pill>
          </HStack>
          <HStack className="justify-between">
            <span className="text-sm text-ink-600">Ville préférée</span>
            <Pill tone="jade">{city ?? '—'}</Pill>
          </HStack>
          <HStack className="justify-between">
            <span className="text-sm text-ink-600">Style</span>
            <Pill tone="gold">{style ?? '—'}</Pill>
          </HStack>
        </VStack>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-500">
          Sauvegarde
        </h2>
        <p className="mb-3 text-sm text-ink-600">
          Tes données restent sur ton appareil. Tu peux les exporter pour migrer.
        </p>
        <HStack gap={2}>
          <Button variant="secondary" block onClick={exportData} disabled={busy}>
            Exporter
          </Button>
          <label className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-pill bg-white px-5 font-semibold text-ink-800 ring-1 ring-ink-200 hover:bg-ink-50">
            Importer
            <input
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void importData(f);
              }}
            />
          </label>
        </HStack>
        {msg && <p className="mt-3 text-xs text-ink-500">{msg}</p>}
      </Card>

      <Card>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-500">
          Zone sensible
        </h2>
        <Button variant="ghost" block onClick={fullReset}>
          Recommencer à zéro
        </Button>
      </Card>
    </div>
  );
}
