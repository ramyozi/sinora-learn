'use client';

import { use, useState } from 'react';
import { useRouter, notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { HSK1_BY_HANZI } from '@sinora-learn/content';
import {
  reviewWriting,
  useProgression,
  type WritingScoreSummary,
} from '@sinora-learn/core';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { WritingPad, CharacterComposition } from '@/components/writing';
import { HanziText, SpeakButton } from '@/components/tts';

export default function CharacterWritingPage({ params }: { params: Promise<{ hanzi: string }> }) {
  const router = useRouter();
  const { hanzi } = use(params);
  const character = decodeURIComponent(hanzi);
  const card = HSK1_BY_HANZI[character];
  if (!card) notFound();

  const [recorded, setRecorded] = useState<WritingScoreSummary | null>(null);
  const addXp = useProgression((s) => s.addXp);
  const touchStreak = useProgression((s) => s.touchStreak);

  async function handleScore(s: WritingScoreSummary) {
    setRecorded(s);
    await reviewWriting(card!.id, { score: s.score });
    const xp = Math.max(2, Math.round(s.score / 10));
    await addXp(xp);
    await touchStreak();
  }

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col px-5 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1.25rem)] md:px-0 md:py-10">
      <header className="mb-4 flex items-center gap-3">
        <Button variant="outline" size="icon" onClick={() => router.back()} aria-label="Retour">
          <X size={18} />
        </Button>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Écriture · HSK1
        </span>
      </header>

      <Card className="mb-5 p-5">
        <div className="flex flex-col items-center gap-2 text-center">
          <HanziText
            text={character}
            as="p"
            className="text-6xl font-bold text-foreground sm:text-7xl"
          />
          <p className="text-xl text-primary">{card.pinyin}</p>
          <p className="text-sm text-muted-foreground">{card.meaning}</p>
          <div className="mt-2 flex items-center gap-2">
            <Badge variant="default">
              {card.strokes} trait{card.strokes > 1 ? 's' : ''}
            </Badge>
            <SpeakButton text={character} size="sm" variant="outline" label="Écouter" />
          </div>
        </div>
      </Card>

      <WritingPad character={character} onScore={handleScore} />

      {card.components && card.components.length > 0 && (
        <Card className="mt-5 p-4">
          <CharacterComposition components={card.components} />
        </Card>
      )}

      {recorded && (
        <Card className="mt-5 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Sauvegardé dans tes révisions
          </p>
          <p className="mt-1 text-sm text-foreground">
            Précision <span className="font-semibold">{recorded.score}%</span>, +
            {Math.max(2, Math.round(recorded.score / 10))} XP.
          </p>
        </Card>
      )}

      <div className="mt-6 flex justify-between gap-2">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft size={14} /> Autres caractères
        </Button>
        <NextCharacterLink currentHanzi={character} />
      </div>
    </div>
  );
}

function NextCharacterLink({ currentHanzi }: { currentHanzi: string }) {
  const router = useRouter();
  const hanzis = Object.values(HSK1_BY_HANZI).map((c) => c.hanzi);
  const idx = hanzis.indexOf(currentHanzi);
  const next = hanzis[(idx + 1) % hanzis.length];
  if (!next || next === currentHanzi) return null;
  return (
    <Button
      variant="outline"
      onClick={() => router.push(`/learn/writing/${encodeURIComponent(next)}`)}
    >
      Suivant <ArrowRight size={14} />
    </Button>
  );
}
