'use client';

import { Plus } from 'lucide-react';

import { cn } from '@/lib/utils';

interface Props {
  components: string[];
  className?: string;
  label?: string;
}

/**
 * Affichage des composants/radicaux d'un caractere compose.
 * Format : 你 = 亻 + 尔
 *
 * Sert d'aide visuelle pendant le tracage : montre la decomposition.
 */
export function CharacterComposition({
  components,
  className,
  label = 'Compose de',
}: Props) {
  if (components.length === 0) return null;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {components.map((comp, i) => (
          <span key={`${comp}-${i}`} className="flex items-center gap-2">
            <span className="hanzi-text display-text inline-flex h-12 w-12 items-center justify-center rounded-md border border-border bg-muted/40 text-2xl font-bold text-foreground">
              {comp}
            </span>
            {i < components.length - 1 && (
              <Plus size={14} className="text-muted-foreground" aria-hidden />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
