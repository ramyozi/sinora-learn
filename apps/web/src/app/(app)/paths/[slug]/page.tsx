'use client';

import { use } from 'react';
import { useRouter, notFound } from 'next/navigation';
import { ChevronLeft, Clock } from 'lucide-react';
import { PATH_BY_SLUG } from '@sinora-learn/content';
import { useProgression } from '@sinora-learn/core';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PathView } from '@/components/paths';

export default function PathDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const router = useRouter();
  const { slug } = use(params);
  const path = PATH_BY_SLUG[slug];
  if (!path) notFound();

  const completedLessons = useProgression((s) => s.completedLessons);
  const completedDialogues = useProgression((s) => s.completedDialogues);

  return (
    <div className="pt-[calc(var(--safe-top)+1rem)] md:pt-8">
      <header className="mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.push('/paths')}
          className="mb-3"
        >
          <ChevronLeft size={14} className="mr-1" />
          Tous les parcours
        </Button>
        <h1 className="display-text text-3xl font-bold text-foreground md:text-4xl">
          {path!.title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{path!.subtitle}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant="outline">
            <Clock size={12} className="mr-1" /> {path!.estimatedHours}h estimees
          </Badge>
          <Badge variant="outline">{path!.chapters.length} chapitres</Badge>
        </div>
        <p className="mt-3 text-sm text-foreground">{path!.description}</p>
      </header>

      <PathView
        path={path!}
        completedLessons={completedLessons}
        completedDialogues={completedDialogues}
      />
    </div>
  );
}
