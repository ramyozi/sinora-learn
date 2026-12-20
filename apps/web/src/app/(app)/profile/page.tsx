'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Download, Upload, RefreshCcw } from 'lucide-react';
import {
  exportAll,
  importAll,
  type BackupBundle,
  useProfile,
  useProgression,
  levelFromXp,
} from '@sinora-learn/core';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { AudioSettings } from '@/components/tts/AudioSettings';
import { QuizModeSelector } from '@/components/settings/QuizModeSelector';
import { CompactModeToggle } from '@/components/settings/CompactModeToggle';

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
      setMsg('Sauvegarde restaurée. Rechargement.');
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
    <div className="pt-[calc(var(--safe-top)+1.5rem)] md:pt-10">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-foreground md:text-4xl">Profil</h1>
        {name && <p className="mt-1 text-base text-muted-foreground">{name}</p>}
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="overflow-hidden bg-gradient-to-br from-primary to-primary/70 text-primary-foreground md:col-span-2">
          <div className="grid gap-2 p-5 sm:grid-cols-2 lg:grid-cols-5">
            <Stat label="Niveau" value={String(lvl.level)} />
            <Stat label="XP" value={String(xp)} />
            <Stat label="Streak" value={`${streak} j`} />
            <Stat label="Leçons" value={`${completedLessons.length} complétées`} />
            <Stat label="Scénarios" value={`${completedDialogues.length} joués`} />
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Préférences
          </h2>
          <div className="flex flex-col gap-2">
            <Row label="Objectif quotidien" value={goal ? `${goal} min` : '-'} />
            <Row label="Ville préférée" value={city ?? '-'} />
            <Row label="Style" value={style ?? '-'} />
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Apparence
          </h2>
          <ThemeSwitcher />
        </Card>

        <Card className="p-5 md:col-span-2">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Lecture audio
          </h2>
          <AudioSettings />
        </Card>

        <Card className="p-5 md:col-span-2">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Mode de quiz dans les leçons
          </h2>
          <p className="mb-3 text-xs text-muted-foreground">
            « Écriture » et « Mixte » nécessitent que les caractères du quiz fassent partie du
            dataset HSK1 du module écriture.
          </p>
          <QuizModeSelector />
        </Card>

        <Card className="p-5 md:col-span-2">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Affichage
          </h2>
          <CompactModeToggle />
        </Card>

        <Card className="p-5 md:col-span-2">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Sauvegarde
          </h2>
          <p className="mb-3 text-sm text-muted-foreground">
            Tes données restent sur ton appareil. Tu peux les exporter pour migrer.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="secondary" onClick={exportData} disabled={busy} block>
              <Download size={16} /> Exporter
            </Button>
            <Button variant="secondary" asChild block>
              <label className="cursor-pointer">
                <Upload size={16} /> Importer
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
            </Button>
          </div>
          {msg && <p className="mt-3 text-xs text-muted-foreground">{msg}</p>}
        </Card>

        <Card className="border-destructive/30 p-5 md:col-span-2">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-destructive">
            Zone sensible
          </h2>
          <Button variant="outline" onClick={fullReset} className="text-destructive hover:bg-destructive/5">
            <RefreshCcw size={16} /> Recommencer à zéro
          </Button>
        </Card>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/75">
        {label}
      </p>
      <p className="display-text mt-0.5 text-xl font-bold">{value}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <Badge variant="default">{value}</Badge>
    </div>
  );
}
