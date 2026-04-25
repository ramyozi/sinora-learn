'use client';

import { use, useMemo, useState } from 'react';
import { useRouter, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { Volume2, X } from 'lucide-react';
import { isSpeechAvailable, speak, useProgression } from '@sinora-learn/core';
import {
  DIALOGUE_BY_SLUG,
  restaurantOrderStory,
  taxiRideStory,
  type Story,
  type StoryNode,
} from '@sinora-learn/content';
import { Button, Card, Mascot, VStack } from '@sinora-learn/ui';

const STORIES: Record<string, Story> = {
  'restaurant-order': restaurantOrderStory,
  'taxi-ride': taxiRideStory,
};

const BACKGROUNDS: Record<string, string> = {
  teahouse:
    'linear-gradient(160deg, #ffe1d3 0%, #ffbea1 40%, #fff0c6 100%)',
  'station-night':
    'linear-gradient(160deg, #171612 0%, #26241e 50%, #39362d 100%)',
  'taxi-night': 'linear-gradient(160deg, #0d3a2f 0%, #16785a 60%, #1e9970 100%)',
  'hotel-front':
    'linear-gradient(160deg, #ecebe5 0%, #d6f1e2 60%, #aee2c8 100%)',
};

export default function DialogueRunner({ params }: { params: Promise<{ slug: string }> }) {
  const router = useRouter();
  const { slug } = use(params);
  const scene = DIALOGUE_BY_SLUG[slug];
  if (!scene) notFound();

  const story = STORIES[scene!.storyId];
  if (!story) notFound();

  const [currentId, setCurrentId] = useState(story!.start);
  const [history, setHistory] = useState<Array<{ nodeId: string; chosenLabel?: string }>>([]);
  const [earnedXp, setEarnedXp] = useState(0);
  const markDialogueDone = useProgression((s) => s.markDialogueDone);

  const node = story!.nodes[currentId] as StoryNode | undefined;

  const bg = useMemo(() => BACKGROUNDS[node?.background ?? ''] ?? BACKGROUNDS.teahouse, [node]);

  if (!node) return null;

  function advance(nextId: string, label?: string, addXp = 0) {
    setHistory((h) => [...h, { nodeId: currentId, ...(label ? { chosenLabel: label } : {}) }]);
    setEarnedXp((x) => x + addXp);
    setCurrentId(nextId);
  }

  function autoAdvance() {
    if (node!.next) advance(node!.next);
  }

  async function finish() {
    const totalXp = (node!.end?.xp ?? 0) + earnedXp;
    await markDialogueDone(scene!.id, totalXp);
    router.push('/home');
  }

  return (
    <div
      className="flex min-h-[100dvh] flex-col px-5 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1.25rem)]"
      style={{ backgroundImage: bg }}
    >
      <header className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="fermer"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink-700 ring-1 ring-ink-200"
        >
          <X size={18} />
        </button>
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-700/80">
          {scene!.title}
        </span>
      </header>

      <div className="flex flex-1 flex-col justify-end">
        <motion.div
          key={node.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          {node.end ? (
            <EndNode end={node.end} earnedXp={earnedXp} onFinish={finish} />
          ) : (
            <NodeView node={node} onAdvance={advance} onAutoAdvance={autoAdvance} />
          )}
        </motion.div>
      </div>
    </div>
  );
}

function NodeView({
  node,
  onAdvance,
  onAutoAdvance,
}: {
  node: StoryNode;
  onAdvance: (nextId: string, label?: string, xp?: number) => void;
  onAutoAdvance: () => void;
}) {
  const speechOk = isSpeechAvailable();
  const isUser = node.speaker === 'user';

  if (node.speaker === 'narrator' && node.note) {
    return (
      <VStack gap={4}>
        <Card tone="ink" className="!bg-ink-900/85 !text-white">
          <p className="text-sm italic leading-relaxed text-white/85">{node.note}</p>
        </Card>
        <Button size="lg" block onClick={onAutoAdvance}>
          Continuer
        </Button>
      </VStack>
    );
  }

  return (
    <VStack gap={4}>
      {node.speakerName && !isUser && (
        <div className="flex items-end gap-3">
          <Mascot mood="idle" size={64} withShadow={false} />
          <span className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-700/80">
            {node.speakerName}
          </span>
        </div>
      )}

      {node.line && (
        <Card className={isUser ? '!bg-brand-50 !ring-brand-200' : ''}>
          <VStack gap={2}>
            <p className="hanzi-text text-2xl font-bold text-ink-900">{node.line.hanzi}</p>
            <p className="text-base text-brand-600">{node.line.pinyin}</p>
            <p className="text-sm text-ink-500">{node.line.translation}</p>
            <button
              type="button"
              onClick={() => speechOk && speak(node.line!.hanzi)}
              className="mt-1 inline-flex h-8 w-fit items-center gap-1.5 rounded-full bg-brand-100 px-3 text-xs font-semibold text-brand-700"
            >
              <Volume2 size={12} /> écouter
            </button>
          </VStack>
        </Card>
      )}

      {node.choices ? (
        <VStack gap={2}>
          {node.choices.map((choice) => (
            <button
              key={choice.label}
              type="button"
              onClick={() => onAdvance(choice.next, choice.label, choice.xp)}
              className="rounded-card bg-white p-4 text-left ring-1 ring-ink-200 transition hover:bg-ink-50"
            >
              <p className="text-sm font-semibold text-ink-800">{choice.label}</p>
              {choice.utterance && (
                <p className="hanzi-text mt-1 text-base text-ink-900">
                  {choice.utterance.hanzi}{' '}
                  <span className="ml-1 text-xs text-brand-600">{choice.utterance.pinyin}</span>
                </p>
              )}
            </button>
          ))}
        </VStack>
      ) : node.next ? (
        <Button size="lg" block onClick={onAutoAdvance}>
          Continuer
        </Button>
      ) : null}
    </VStack>
  );
}

function EndNode({
  end,
  earnedXp,
  onFinish,
}: {
  end: NonNullable<StoryNode['end']>;
  earnedXp: number;
  onFinish: () => void;
}) {
  const total = end.xp + earnedXp;
  return (
    <VStack gap={5} className="pt-6 text-center">
      <div className="flex justify-center">
        <Mascot mood="cheer" size={170} />
      </div>
      <h2 className="display-text text-3xl font-bold text-ink-900">{end.title}</h2>
      <p className="text-base text-ink-700">{end.summary}</p>
      <Card tone="gold" className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-ink-900/70">XP gagnés</p>
        <p className="display-text text-4xl font-bold text-ink-900">+{total}</p>
        <p className="mt-1 text-xs text-ink-800/80">
          fin de scène {end.xp} + bonus choix {earnedXp}
        </p>
      </Card>
      <Button size="lg" block onClick={onFinish}>
        Retour
      </Button>
    </VStack>
  );
}
