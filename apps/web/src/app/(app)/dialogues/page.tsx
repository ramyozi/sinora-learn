'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, Clock, MapPin, Users } from 'lucide-react';
import { useProgression } from '@sinora-learn/core';
import {
  DIALOGUES,
  CHARACTER_BY_ID,
  type City,
  type CharacterId,
  type DialogueScene,
} from '@sinora-learn/content';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CharacterPortrait } from '@/components/characters';
import { Hero, SceneCover, EditorialSection } from '@/components/visual';
import { cityTone, cityFlavor } from '@/lib/city-palette';
import { cn } from '@/lib/utils';

type CityFilter = 'all' | City;

export default function DialoguesPage() {
  const completed = useProgression((s) => s.completedDialogues);
  const [cityFilter, setCityFilter] = useState<CityFilter>('all');

  const availableCities = useMemo(() => {
    const set = new Set<City>();
    DIALOGUES.forEach((d) => {
      if (d.city) set.add(d.city);
    });
    return Array.from(set).sort();
  }, []);

  const visible = useMemo(() => {
    if (cityFilter === 'all') return DIALOGUES;
    return DIALOGUES.filter((d) => d.city === cityFilter);
  }, [cityFilter]);

  return (
    <div className="pt-[calc(var(--safe-top)+0.5rem)] md:pt-6">
      <Hero
        eyebrow="Scenarios"
        title="Scenes immersives"
        subtitle="Joue de petits moments de la vie chinoise. Choisis tes mots, tes pauses, tes erreurs."
        tone="jade"
        compact
        cta={
          <Link href="/characters">
            <Button size="sm" variant="secondary" className="!bg-white/20 !text-white hover:!bg-white/30">
              <Users size={14} className="mr-1.5" />
              Voir les personnages
            </Button>
          </Link>
        }
      />

      {availableCities.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={cityFilter === 'all' ? 'default' : 'outline'}
            onClick={() => setCityFilter('all')}
          >
            Toutes
          </Button>
          {availableCities.map((c) => (
            <Button
              key={c}
              size="sm"
              variant={cityFilter === c ? 'default' : 'outline'}
              onClick={() => setCityFilter(c)}
            >
              <MapPin size={12} className="mr-1.5" />
              {c}
            </Button>
          ))}
        </div>
      )}

      {cityFilter !== 'all' && cityFlavor(cityFilter) && (
        <p className="mt-3 max-w-prose text-sm italic text-muted-foreground">
          {cityFlavor(cityFilter)}
        </p>
      )}

      <EditorialSection
        eyebrow={cityFilter === 'all' ? 'Tout le repertoire' : cityFilter}
        title={
          visible.length === 0
            ? 'Bientot disponible'
            : `${visible.length} scene${visible.length > 1 ? 's' : ''}`
        }
        variant="default"
        className="mt-6"
      >
        {visible.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aucun scenario pour cette ville pour l&apos;instant.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {visible.map((d) => (
              <DialogueSceneCover key={d.id} dialogue={d} done={completed.includes(d.id)} />
            ))}
          </div>
        )}
      </EditorialSection>
    </div>
  );
}

function DialogueSceneCover({
  dialogue,
  done,
}: {
  dialogue: DialogueScene;
  done: boolean;
}) {
  const mainCharacterId = dialogue.characterIds?.[0] as CharacterId | undefined;
  const character = mainCharacterId ? CHARACTER_BY_ID[mainCharacterId] : undefined;
  const tone = cityTone(dialogue.city ?? null);

  return (
    <div className="relative">
      {done && (
        <span className="absolute right-3 top-3 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-success text-success-foreground shadow-md">
          <Check size={14} />
        </span>
      )}
      <SceneCover
        eyebrow={dialogue.city ?? 'Chine'}
        title={dialogue.title}
        subtitle={dialogue.subtitle}
        tone={tone}
        portrait={
          character ? (
            <CharacterPortrait character={character} size={72} animated />
          ) : undefined
        }
        meta={
          <>
            <span className="inline-flex items-center gap-1">
              <Clock size={11} /> {dialogue.estimatedMinutes} min
            </span>
            <Badge
              variant="outline"
              className={cn(
                '!border-white/30 !bg-white/15 !text-white',
              )}
            >
              {dialogue.difficulty}
            </Badge>
          </>
        }
        href={`/dialogues/${dialogue.slug}`}
      />
    </div>
  );
}
