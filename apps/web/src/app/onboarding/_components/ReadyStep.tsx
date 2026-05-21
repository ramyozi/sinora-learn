'use client';

import { motion } from 'framer-motion';
import { useProfile } from '@sinora-learn/core';
import { Button } from '@/components/ui/button';
import { RiveMascotte } from '@/components/rive/RiveMascotte';
import { HanziText } from '@/components/tts';

export function ReadyStep({ onFinish }: { onFinish: () => void }) {
  const name = useProfile((s) => s.displayName);

  return (
    <div className="flex flex-1 flex-col justify-between gap-6 pt-4">
      <div className="flex flex-col gap-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 240, damping: 18, delay: 0.15 }}
          className="flex justify-center"
        >
          <RiveMascotte mood="cheer" size={200} />
        </motion.div>

        <div className="flex flex-col gap-3 text-center">
          <h2 className="display-text text-3xl font-bold text-foreground">
            {name ? `${name}, on est prêts.` : 'On est prêts.'}
          </h2>
          <p className="text-base text-foreground">
            Première leçon dans une minute.
            <br />
            Tu vas voir, c&apos;est plus facile que tu ne crois.
          </p>
          <HanziText
            text="加油"
            as="p"
            className="text-4xl text-primary"
          />
          <p className="text-sm italic text-muted-foreground">
            jiā yóu : courage, donne tout.
          </p>
        </div>
      </div>

      <Button size="lg" block onClick={onFinish}>
        Entrer dans Sinora Learn
      </Button>
    </div>
  );
}
