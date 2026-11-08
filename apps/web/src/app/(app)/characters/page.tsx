'use client';

import { useState } from 'react';
import { CHARACTERS, type Character } from '@sinora-learn/content';

import { CharacterCard } from '@/components/characters';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type RoleFilter = 'all' | Character['role'];

const FILTERS: Array<{ value: RoleFilter; label: string }> = [
  { value: 'all', label: 'Tous' },
  { value: 'mentor', label: 'Mentor' },
  { value: 'friend', label: 'Amis' },
  { value: 'host', label: 'Hotes' },
  { value: 'driver', label: 'Chauffeurs' },
  { value: 'shopkeeper', label: 'Commercants' },
  { value: 'student', label: 'Etudiants' },
  { value: 'child', label: 'Enfants' },
];

export default function CharactersPage() {
  const [filter, setFilter] = useState<RoleFilter>('all');

  const visible = filter === 'all'
    ? CHARACTERS
    : CHARACTERS.filter((c) => c.role === filter);

  return (
    <div className="pt-[calc(var(--safe-top)+1.5rem)] md:pt-10">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-foreground md:text-4xl">Personnages</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Les visages qui peuplent tes scenarios. Chacun avec sa region, son ton, son histoire.
        </p>
      </header>

      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const count = f.value === 'all'
            ? CHARACTERS.length
            : CHARACTERS.filter((c) => c.role === f.value).length;
          if (count === 0 && f.value !== 'all') return null;
          const active = filter === f.value;
          return (
            <Button
              key={f.value}
              size="sm"
              variant={active ? 'default' : 'outline'}
              onClick={() => setFilter(f.value)}
              className={cn(active && 'shadow-sm')}
            >
              {f.label}
              <span className="ml-1 text-xs opacity-70">{count}</span>
            </Button>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {visible.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Aucun personnage dans cette categorie pour l&apos;instant.
        </p>
      )}
    </div>
  );
}
