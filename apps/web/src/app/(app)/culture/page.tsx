'use client';

import { useMemo, useState } from 'react';
import { CULTURE_CARDS, type CultureCard as CultureCardType, type CultureCategory } from '@sinora-learn/content';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AppIcon, type IconName } from '@/components/ui/app-icon';
import { Hero, EditorialSection } from '@/components/visual';
import { cn } from '@/lib/utils';

type CategoryFilter = 'all' | CultureCategory;

const CATEGORY_LABELS: Record<CultureCategory, string> = {
  etiquette: 'Etiquette',
  food: 'Gastronomie',
  apps: 'Applications',
  transport: 'Transport',
  'travel-tip': 'Conseils voyage',
  internet: 'Internet',
  superstition: 'Superstitions',
  lifestyle: 'Lifestyle',
  regional: 'Regional',
  language: 'Langue',
};

const TONE_BG: Record<CultureCategory, string> = {
  etiquette: 'bg-primary/10 text-primary',
  food: 'bg-accent/15 text-accent',
  apps: 'bg-success/15 text-success',
  transport: 'bg-muted text-foreground',
  'travel-tip': 'bg-primary/10 text-primary',
  internet: 'bg-accent/15 text-accent',
  superstition: 'bg-primary/10 text-primary',
  lifestyle: 'bg-success/15 text-success',
  regional: 'bg-muted text-foreground',
  language: 'bg-accent/15 text-accent',
};

export default function CulturePage() {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const availableCats = useMemo(() => {
    const set = new Set<CultureCategory>();
    CULTURE_CARDS.forEach((c) => set.add(c.category));
    return Array.from(set);
  }, []);

  const featured = CULTURE_CARDS[0];
  const visible = useMemo(() => {
    const base = filter === 'all' ? CULTURE_CARDS : CULTURE_CARDS.filter((c) => c.category === filter);
    return featured && filter === 'all' ? base.filter((c) => c.id !== featured.id) : base;
  }, [filter, featured]);

  return (
    <div className="pt-[calc(var(--safe-top)+0.5rem)] md:pt-6">
      <Hero
        eyebrow="Contexte"
        title="Culture et voyage"
        subtitle="Le savoir qui evite les bourdes et ouvre les portes. Pas un cours academique, des reflexes."
        tone="ink"
        compact
      />

      {availableCats.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
          >
            Toutes
          </Button>
          {availableCats.map((c) => (
            <Button
              key={c}
              size="sm"
              variant={filter === c ? 'default' : 'outline'}
              onClick={() => setFilter(c)}
            >
              {CATEGORY_LABELS[c]}
            </Button>
          ))}
        </div>
      )}

      {featured && filter === 'all' && (
        <EditorialSection
          eyebrow="A retenir aujourd'hui"
          title={featured.title}
          variant="narrative"
          className="mt-6"
        >
          <Card className="overflow-hidden border-l-4 border-l-primary bg-gradient-to-br from-primary/5 to-card p-6">
            <div className="flex items-start gap-4">
              <span
                className={cn(
                  'flex h-14 w-14 flex-none items-center justify-center rounded-2xl text-2xl',
                  TONE_BG[featured.category],
                )}
              >
                <AppIcon name={featured.icon as IconName} size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                  {CATEGORY_LABELS[featured.category]}
                </p>
                <p className="mt-2 break-words text-base leading-relaxed text-foreground">
                  {featured.body}
                </p>
              </div>
            </div>
          </Card>
        </EditorialSection>
      )}

      <EditorialSection
        eyebrow="Repertoire"
        title={filter === 'all' ? 'Toutes les cartes' : CATEGORY_LABELS[filter]}
        variant="default"
        className="mt-8"
      >
        {visible.length === 0 ? (
          <p className="text-sm text-muted-foreground">Aucune carte dans cette categorie.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {visible.map((c, idx) => (
              <CultureMini key={c.id} card={c} alt={idx % 2 === 1} />
            ))}
          </div>
        )}
      </EditorialSection>
    </div>
  );
}

function CultureMini({ card, alt }: { card: CultureCardType; alt: boolean }) {
  return (
    <Card className={cn('group h-full overflow-hidden p-0 transition-shadow hover:shadow-md', alt && 'sm:translate-y-2')}>
      <div className={cn('flex h-full', alt ? 'flex-row-reverse' : 'flex-row')}>
        <span
          className={cn(
            'flex w-14 flex-none items-center justify-center',
            TONE_BG[card.category],
          )}
        >
          <AppIcon name={card.icon as IconName} size={22} />
        </span>
        <div className="min-w-0 flex-1 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {CATEGORY_LABELS[card.category]}
          </p>
          <h3 className="mt-0.5 break-words text-sm font-bold leading-tight text-foreground">
            {card.title}
          </h3>
          <p className="mt-1 line-clamp-3 break-words text-xs leading-relaxed text-muted-foreground">
            {card.body}
          </p>
        </div>
      </div>
    </Card>
  );
}
