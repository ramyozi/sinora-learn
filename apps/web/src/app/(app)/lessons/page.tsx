'use client';

import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';
import { useProgression } from '@sinora-learn/core';
import { LESSONS, type Lesson } from '@sinora-learn/content';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AppIcon, type IconName } from '@/components/ui/app-icon';
import { Hero, SceneCover, EditorialSection, type SceneCoverTone } from '@/components/visual';
import { cn } from '@/lib/utils';

const TONE_BG: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-accent',
  success: 'bg-success/15 text-success',
  muted: 'bg-muted text-foreground',
};

const SCENE_TONE: Record<string, SceneCoverTone> = {
  primary: 'cinnabar',
  accent: 'accent',
  success: 'jade',
  muted: 'ink',
};

export default function LessonsPage() {
  const completed = useProgression((s) => s.completedLessons);
  const featured = LESSONS.find((l) => !completed.includes(l.id)) ?? LESSONS[0];
  const rest = LESSONS.filter((l) => l.id !== featured?.id);
  const easy = rest.filter((l) => l.difficulty === 'starter' || l.difficulty === 'easy');
  const harder = rest.filter((l) => l.difficulty === 'medium' || l.difficulty === 'hard');

  return (
    <div className="pt-[calc(var(--safe-top)+0.5rem)] md:pt-6">
      <Hero
        eyebrow="Bibliotheque"
        title="Lecons"
        subtitle="Phrases utiles, regroupees par contexte de voyage. Une lecon courte = un moment de la journee."
        tone="accent"
        compact
      />

      {featured && (
        <EditorialSection
          eyebrow="A reprendre"
          title="Ta prochaine lecon"
          variant="default"
          className="mt-8"
        >
          <SceneCover
            eyebrow={featured.category}
            title={featured.title}
            subtitle={featured.description}
            tone={SCENE_TONE[featured.tone] ?? 'cinnabar'}
            meta={
              <>
                <span>{featured.wordIds.length} mots</span>
                <span aria-hidden>·</span>
                <span>+{featured.xpReward} XP</span>
              </>
            }
            href={`/lessons/${featured.slug}`}
            portrait={
              <span className="hidden h-20 w-20 items-center justify-center rounded-2xl bg-white/15 text-3xl md:flex">
                <AppIcon name={featured.icon as IconName} size={32} />
              </span>
            }
          />
        </EditorialSection>
      )}

      {easy.length > 0 && (
        <EditorialSection
          eyebrow="Bases"
          title="Premiers reflexes"
          intro="Les indispensables pour commencer. A revoir regulierement."
          variant="default"
          className="mt-8"
        >
          <div className="grid gap-3 md:grid-cols-2">
            {easy.map((l) => (
              <LessonCard key={l.id} lesson={l} done={completed.includes(l.id)} />
            ))}
          </div>
        </EditorialSection>
      )}

      {harder.length > 0 && (
        <EditorialSection
          eyebrow="Plus loin"
          title="Au dela des bases"
          intro="Pour les lecons plus exigeantes : negocier, expliquer, comprendre des reponses."
          variant="default"
          className="mt-8"
        >
          <div className="grid gap-3 md:grid-cols-2">
            {harder.map((l) => (
              <LessonCard key={l.id} lesson={l} done={completed.includes(l.id)} />
            ))}
          </div>
        </EditorialSection>
      )}

      {completed.length > 0 && (
        <EditorialSection
          eyebrow="Acquis"
          title={`${completed.length} lecon${completed.length > 1 ? 's' : ''} validee${completed.length > 1 ? 's' : ''}`}
          intro="A reactiver pour entretenir la memoire."
          variant="default"
          className="mt-8"
        >
          <Card className="bg-success/5 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles size={14} className="text-success" />
              <span className="text-sm text-foreground">
                Tu peux relancer une lecon deja faite pour grappiller des XP bonus.
              </span>
            </div>
          </Card>
        </EditorialSection>
      )}
    </div>
  );
}

/**
 * Card de lecon avec icone large en haut (vs petite a gauche en V1).
 * Layout vertical pour casser la grille horizontale repetee.
 */
function LessonCard({ lesson, done }: { lesson: Lesson; done: boolean }) {
  return (
    <Link href={`/lessons/${lesson.slug}`} className="block">
      <Card className="group h-full overflow-hidden p-0 transition-shadow hover:shadow-md">
        <div className="flex items-stretch">
          <span
            className={cn(
              'flex w-16 flex-none items-center justify-center',
              TONE_BG[lesson.tone] ?? TONE_BG.muted,
            )}
          >
            <AppIcon name={lesson.icon as IconName} size={26} />
          </span>
          <div className="min-w-0 flex-1 p-4">
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {lesson.wordIds.length} mots · {lesson.xpReward} XP
              </Badge>
              {done && (
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-success/15">
                  <Check size={11} className="text-success" />
                </span>
              )}
            </div>
            <p className="mt-2 break-words text-base font-bold leading-tight text-foreground">
              {lesson.title}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{lesson.subtitle}</p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
