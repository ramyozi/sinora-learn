'use client';

import type { Character } from '@sinora-learn/content';

import { Card } from '@/components/ui/card';
import { CharacterPortrait } from './CharacterPortrait';

interface Props {
  character: Character;
  /** Active si on doit montrer la bio sous le portrait. */
  showBackground?: boolean;
  className?: string;
}

const ROLE_LABEL: Record<Character['role'], string> = {
  mentor: 'Mentor',
  friend: 'Ami',
  shopkeeper: 'Commercant',
  driver: 'Chauffeur',
  student: 'Etudiant',
  guide: 'Guide',
  child: 'Enfant',
  host: 'Hote',
};

export function CharacterCard({ character, showBackground = true, className }: Props) {
  return (
    <Card className={className}>
      <div className="flex items-start gap-4 p-4">
        <CharacterPortrait character={character} size={56} animated />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <h3 className="display-text text-base font-semibold text-foreground">
              {character.name.translation}
            </h3>
            <span className="hanzi-text text-sm text-muted-foreground">
              {character.name.hanzi}
            </span>
          </div>
          <p className="text-xs uppercase tracking-wider text-primary">
            {ROLE_LABEL[character.role]}
            {character.region ? ` · ${character.region}` : ''}
          </p>
          {showBackground && (
            <p className="mt-2 text-sm text-muted-foreground">{character.background}</p>
          )}
          <div className="mt-2 flex flex-wrap gap-1">
            {character.personality.map((trait) => (
              <span
                key={trait}
                className="rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
