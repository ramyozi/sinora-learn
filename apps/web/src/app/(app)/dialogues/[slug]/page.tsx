'use client';

import { use, useState } from 'react';
import { useRouter, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useProgression } from '@sinora-learn/core';
import {
  DIALOGUE_BY_SLUG,
  CHARACTER_BY_ID,
  restaurantOrderStory,
  taxiRideStory,
  airportArrivalStory,
  marketHaggleStory,
  metroRideStory,
  alipayPayStory,
  hotelCheckinStory,
  pharmacyVisitStory,
  emergencyCallStory,
  didiCallStory,
  wechatAddStory,
  streetFoodStory,
  shoppingClothesStory,
  type Story,
  type StoryNode,
  type CharacterId,
} from '@sinora-learn/content';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { RiveMascotte } from '@/components/rive/RiveMascotte';
import { CharacterPortrait } from '@/components/characters';
import { HanziText, SpeakButton } from '@/components/tts';
import { cn } from '@/lib/utils';

const STORIES: Record<string, Story> = {
  'restaurant-order': restaurantOrderStory,
  'taxi-ride': taxiRideStory,
  'airport-arrival': airportArrivalStory,
  'market-haggle': marketHaggleStory,
  'metro-ride': metroRideStory,
  'alipay-pay': alipayPayStory,
  'hotel-checkin': hotelCheckinStory,
  'pharmacy-visit': pharmacyVisitStory,
  'emergency-call': emergencyCallStory,
  'didi-call': didiCallStory,
  'wechat-add': wechatAddStory,
  'street-food': streetFoodStory,
  'shopping-clothes': shoppingClothesStory,
};

export default function DialogueRunner({ params }: { params: Promise<{ slug: string }> }) {
  const router = useRouter();
  const { slug } = use(params);
  const scene = DIALOGUE_BY_SLUG[slug];
  if (!scene) notFound();

  const story = STORIES[scene!.storyId];
  if (!story) notFound();

  const [currentId, setCurrentId] = useState(story!.start);
  const [earnedXp, setEarnedXp] = useState(0);
  const markDialogueDone = useProgression((s) => s.markDialogueDone);

  const node = story!.nodes[currentId] as StoryNode | undefined;
  if (!node) return null;

  function advance(nextId: string, addXp = 0) {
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
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col px-5 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1.25rem)] md:px-0 md:py-10">
      <header className="mb-4 flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={() => router.back()}
          aria-label="Quitter le scénario"
        >
          <X size={18} />
        </Button>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {scene!.title}
        </span>
      </header>

      <motion.div
        key={node.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="flex flex-1 flex-col justify-end"
      >
        {node.end ? (
          <EndNode end={node.end} earnedXp={earnedXp} onFinish={finish} />
        ) : (
          <NodeView node={node} onAdvance={advance} onAutoAdvance={autoAdvance} />
        )}
      </motion.div>
    </div>
  );
}

function NodeView({
  node,
  onAdvance,
  onAutoAdvance,
}: {
  node: StoryNode;
  onAdvance: (nextId: string, xp?: number) => void;
  onAutoAdvance: () => void;
}) {
  const isUser = node.speaker === 'user';

  if (node.speaker === 'narrator' && node.note) {
    return (
      <div className="flex flex-col gap-4">
        <Card className="bg-foreground text-background">
          <div className="p-5">
            <p className="text-sm italic leading-relaxed text-background/85">{node.note}</p>
          </div>
        </Card>
        <Button size="lg" block onClick={onAutoAdvance}>
          Continuer
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {node.speakerName && !isUser && (
        <div className="flex items-end gap-3">
          <SpeakerAvatar characterId={node.characterId} />
          <span className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {node.speakerName}
          </span>
        </div>
      )}

      {node.line && (
        <Card className={cn(isUser && 'border-primary/40 bg-primary/5')}>
          <div className="p-5">
            <HanziText
              text={node.line.hanzi}
              as="p"
              className="break-words text-2xl font-bold text-foreground"
            />
            <p className="mt-1 text-base text-primary">{node.line.pinyin}</p>
            <p className="mt-2 text-sm text-muted-foreground">{node.line.translation}</p>
            <SpeakButton
              text={node.line.hanzi}
              size="sm"
              variant="outline"
              label="Écouter"
              className="mt-3"
            />
          </div>
        </Card>
      )}

      {node.choices ? (
        <div className="flex flex-col gap-2">
          {node.choices.map((choice) => (
            <button
              key={choice.label}
              type="button"
              onClick={() => onAdvance(choice.next, choice.xp)}
              className="rounded-lg border border-border bg-card p-4 text-left transition-colors hover:bg-muted"
            >
              <p className="text-sm font-semibold text-foreground">{choice.label}</p>
              {choice.utterance && (
                <p className="mt-1 flex flex-wrap items-baseline gap-2 break-words text-base text-foreground">
                  <HanziText text={choice.utterance.hanzi} inert className="font-medium" />
                  <span className="text-xs text-primary">{choice.utterance.pinyin}</span>
                </p>
              )}
            </button>
          ))}
        </div>
      ) : node.next ? (
        <Button size="lg" block onClick={onAutoAdvance}>
          Continuer
        </Button>
      ) : null}
    </div>
  );
}

/**
 * Avatar du speaker en cours.
 * Si characterId connu, on rend le portrait du personnage.
 * Sinon fallback sur la mascotte pour preserver V1.
 */
function SpeakerAvatar({ characterId }: { characterId?: CharacterId }) {
  const character = characterId ? CHARACTER_BY_ID[characterId] : undefined;
  if (character) {
    return <CharacterPortrait character={character} size={56} animated />;
  }
  return <RiveMascotte mood="idle" size={56} withShadow={false} />;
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
    <div className="flex flex-col items-center gap-5 pt-6 text-center">
      <RiveMascotte mood="cheer" size={170} />
      <h2 className="display-text text-3xl font-bold text-foreground">{end.title}</h2>
      <p className="text-base text-muted-foreground">{end.summary}</p>
      <Card className="w-full bg-accent text-accent-foreground">
        <div className="p-5 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground/80">
            XP gagnés
          </p>
          <p className="display-text mt-1 text-4xl font-bold">+{total}</p>
          <p className="mt-1 text-xs text-accent-foreground/80">
            fin de scène {end.xp} + bonus choix {earnedXp}
          </p>
        </div>
      </Card>
      <Button size="lg" block onClick={onFinish}>
        Retour
      </Button>
    </div>
  );
}
