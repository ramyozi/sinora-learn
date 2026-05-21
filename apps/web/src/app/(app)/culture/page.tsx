'use client';

import { CULTURE_CARDS } from '@sinora-learn/content';
import { Card } from '@/components/ui/card';
import { AppIcon, type IconName } from '@/components/ui/app-icon';

export default function CulturePage() {
  return (
    <div className="pt-[calc(var(--safe-top)+1.5rem)] md:pt-10">
      <header className="mb-6">
        <h1 className="display-text text-3xl font-bold text-foreground md:text-4xl">
          Culture et voyage
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Le contexte derrière les mots. Le petit savoir qui change tout sur place.
        </p>
      </header>

      <div className="grid gap-3 md:grid-cols-2">
        {CULTURE_CARDS.map((c) => (
          <Card key={c.id} className="p-5">
            <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <AppIcon name={c.icon as IconName} size={20} />
            </span>
            <h2 className="display-text text-lg font-bold leading-tight text-foreground">
              {c.title}
            </h2>
            <p className="mt-1.5 break-words text-sm leading-relaxed text-muted-foreground">
              {c.body}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
