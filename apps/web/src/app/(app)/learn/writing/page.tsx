'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, PenLine, Sparkles } from 'lucide-react';
import { extendedWritingStats, type ExtendedWritingStats } from '@sinora-learn/core';
import { HSK1_CHARACTERS, CHARACTER_GROUPS, charactersByGroup, type CharacterCard } from '@sinora-learn/content';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { HanziText } from '@/components/tts';
import { WritingStatsCard } from '@/components/writing';
import { cn } from '@/lib/utils';

const GROUP_LABELS: Record<string, string> = {
  people: 'Personnes',
  common: 'Mots courants',
  numbers: 'Chiffres',
  nature: 'Nature et temps',
  verbs: 'Verbes',
  places: 'Lieux',
  food: 'Nourriture',
};

export default function WritingHomePage() {
  const [stats, setStats] = useState<ExtendedWritingStats | null>(null);

  useEffect(() => {
    let cancelled = false;
    extendedWritingStats().then((s) => {
      if (!cancelled) setStats(s);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const totalChars = HSK1_CHARACTERS.length;

  return (
    <div className="pt-[calc(var(--safe-top)+1.5rem)] md:pt-10">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="display-text text-3xl font-bold text-foreground md:text-4xl">Écriture</h1>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            Apprends à tracer les caractères chinois. {totalChars} caractères HSK1 essentiels pour commencer.
          </p>
        </div>
        <PenLine size={36} className="hidden text-primary md:block" aria-hidden />
      </header>

      <div className="mb-6 grid gap-3 md:grid-cols-3">
        <Card className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Caractères</p>
          <p className="display-text mt-1 text-2xl font-bold text-foreground">
            {stats?.total ?? 0}
            <span className="ml-1 text-sm font-medium text-muted-foreground">/ {totalChars}</span>
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">commencés</p>
        </Card>
        <Card className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">À revoir</p>
          <p className="display-text mt-1 text-2xl font-bold text-foreground">{stats?.dueNow ?? 0}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">cartes dues</p>
        </Card>
        <Card className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Précision moy.</p>
          <p className="display-text mt-1 text-2xl font-bold text-foreground">
            {stats?.averageScore !== null && stats?.averageScore !== undefined ? `${stats.averageScore}%` : '—'}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">sur tes quiz</p>
        </Card>
      </div>

      {stats && stats.total > 0 && (
        <WritingStatsCard stats={stats} className="mb-4" />
      )}

      {stats && stats.dueNow > 0 && (
        <Link href="/learn/writing/review" className="mb-6 block">
          <Card className="border-primary/30 bg-primary/5 p-5 transition-colors hover:bg-primary/10">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Sparkles size={20} aria-hidden />
                </span>
                <div>
                  <p className="font-bold text-foreground">Session de révision</p>
                  <p className="text-sm text-muted-foreground">
                    {stats.dueNow} caractère{stats.dueNow > 1 ? 's' : ''} à retracer maintenant
                  </p>
                </div>
              </div>
              <ArrowRight size={18} className="text-primary" aria-hidden />
            </div>
          </Card>
        </Link>
      )}

      <Tabs defaultValue="people">
        {/* h-auto : sans ça, la base shadcn `h-10` fige la hauteur et les
            filtres qui passent à la ligne débordent sous les cartes. */}
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1.5 bg-muted p-1.5">
          {CHARACTER_GROUPS.map((g) => (
            <TabsTrigger key={g} value={g}>
              {GROUP_LABELS[g]}
            </TabsTrigger>
          ))}
        </TabsList>
        {CHARACTER_GROUPS.map((g) => (
          <TabsContent key={g} value={g}>
            <CharacterGrid characters={charactersByGroup(g)} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function CharacterGrid({ characters }: { characters: CharacterCard[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {characters
        .slice()
        .sort((a, b) => a.strokes - b.strokes)
        .map((c) => (
          <Link key={c.id} href={`/learn/writing/${encodeURIComponent(c.hanzi)}`} className="block">
            <Card className="h-full p-4 transition-colors hover:bg-muted/40">
              <div className="flex h-full flex-col items-center text-center">
                <HanziText
                  text={c.hanzi}
                  as="span"
                  inert
                  className={cn('text-4xl font-bold text-foreground')}
                />
                <p className="mt-2 text-sm text-primary">{c.pinyin}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{c.meaning}</p>
                <Badge variant="default" className="mt-2 !text-[10px]">
                  {c.strokes} trait{c.strokes > 1 ? 's' : ''}
                </Badge>
              </div>
            </Card>
          </Link>
        ))}
    </div>
  );
}
