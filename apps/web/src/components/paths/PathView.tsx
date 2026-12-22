'use client';

import Link from 'next/link';
import { Check, ChevronRight, Flag, MessageCircle } from 'lucide-react';
import {
  LESSON_BY_ID,
  DIALOGUE_BY_SLUG,
  DIALOGUES,
  type LearningPath,
  type PathUnit,
} from '@sinora-learn/content';

import { Card } from '@/components/ui/card';
import { AppIcon, type IconName } from '@/components/ui/app-icon';
import { cn } from '@/lib/utils';

const TONE_BG: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-accent',
  success: 'bg-success/15 text-success',
  muted: 'bg-muted text-foreground',
};

interface Props {
  path: LearningPath;
  completedLessons: string[];
  completedDialogues: string[];
}

export function PathView({ path, completedLessons, completedDialogues }: Props) {
  return (
    <div className="flex flex-col gap-6">
      {path.chapters.map((chapter, idx) => (
        <section key={chapter.id} className="flex flex-col gap-3">
          <header className="flex items-center gap-3">
            <span
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-lg',
                TONE_BG[chapter.tone] ?? TONE_BG.muted,
              )}
            >
              <AppIcon name={chapter.icon as IconName} size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Chapitre {idx + 1}
              </p>
              <h2 className="display-text text-lg font-bold leading-tight text-foreground">
                {chapter.title}
              </h2>
              {chapter.subtitle && (
                <p className="text-xs text-muted-foreground">{chapter.subtitle}</p>
              )}
            </div>
          </header>
          <ol className="flex flex-col gap-2 border-l-2 border-dashed border-border pl-4">
            {chapter.units.map((unit, ui) => (
              <li key={`${chapter.id}-${ui}`}>
                <UnitCard
                  unit={unit}
                  completedLessons={completedLessons}
                  completedDialogues={completedDialogues}
                />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function UnitCard({
  unit,
  completedLessons,
  completedDialogues,
}: {
  unit: PathUnit;
  completedLessons: string[];
  completedDialogues: string[];
}) {
  if (unit.kind === 'lesson') {
    const lesson = LESSON_BY_ID[unit.lessonId];
    if (!lesson) {
      return (
        <Card className="p-3 opacity-60">
          <p className="text-xs text-muted-foreground">Lecon introuvable : {unit.lessonId}</p>
        </Card>
      );
    }
    const done = completedLessons.includes(lesson.id);
    return (
      <Link href={`/lessons/${lesson.slug}`} className="block">
        <Card className={cn('p-3 transition-colors hover:bg-muted/40', done && 'border-success/40 bg-success/5')}>
          <div className="flex items-center gap-3">
            <span
              className={cn(
                'flex h-8 w-8 flex-none items-center justify-center rounded-md',
                TONE_BG[lesson.tone] ?? TONE_BG.muted,
              )}
            >
              <AppIcon name={lesson.icon as IconName} size={14} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Lecon</p>
              <p className="text-sm font-semibold text-foreground">{lesson.title}</p>
            </div>
            {done ? (
              <Check size={14} className="text-success" />
            ) : (
              <ChevronRight size={14} className="text-muted-foreground" />
            )}
          </div>
        </Card>
      </Link>
    );
  }
  if (unit.kind === 'dialogue') {
    const dialogue =
      DIALOGUES.find((d) => d.id === unit.dialogueId) ?? DIALOGUE_BY_SLUG[unit.dialogueId];
    if (!dialogue) {
      return (
        <Card className="p-3 opacity-60">
          <p className="text-xs text-muted-foreground">Dialogue introuvable : {unit.dialogueId}</p>
        </Card>
      );
    }
    const done = completedDialogues.includes(dialogue.id);
    return (
      <Link href={`/dialogues/${dialogue.slug}`} className="block">
        <Card className={cn('p-3 transition-colors hover:bg-muted/40', done && 'border-success/40 bg-success/5')}>
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 flex-none items-center justify-center rounded-md bg-accent/15 text-accent">
              <MessageCircle size={14} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Dialogue {dialogue.city ? `· ${dialogue.city}` : ''}
              </p>
              <p className="text-sm font-semibold text-foreground">{dialogue.title}</p>
            </div>
            {done ? (
              <Check size={14} className="text-success" />
            ) : (
              <ChevronRight size={14} className="text-muted-foreground" />
            )}
          </div>
        </Card>
      </Link>
    );
  }
  // milestone
  return (
    <Card className="border-primary/30 bg-primary/5 p-3">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Flag size={14} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] uppercase tracking-wider text-primary">Etape</p>
          <p className="text-sm font-semibold text-foreground">{unit.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{unit.description}</p>
        </div>
      </div>
    </Card>
  );
}
