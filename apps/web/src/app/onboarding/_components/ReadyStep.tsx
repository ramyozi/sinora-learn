'use client';

import { motion } from 'framer-motion';
import { useProfile } from '@sinora-learn/core';
import { Button, Mascot, VStack } from '@sinora-learn/ui';

export function ReadyStep({ onFinish }: { onFinish: () => void }) {
  const name = useProfile((s) => s.displayName);

  return (
    <VStack gap={6} className="flex-1 justify-between pt-4">
      <VStack gap={5}>
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 240, damping: 18, delay: 0.15 }}
          className="flex justify-center"
        >
          <Mascot mood="cheer" size={200} />
        </motion.div>

        <VStack gap={3} className="text-center">
          <h2 className="display-text text-3xl font-bold text-ink-900">
            {name ? `${name}, on est prêts.` : 'On est prêts.'}
          </h2>
          <p className="text-base text-ink-700">
            Première leçon dans une minute.
            <br />
            Tu vas voir, c'est plus facile que tu ne crois.
          </p>
          <p className="hanzi-text text-4xl text-brand-600">加油！</p>
          <p className="text-sm italic text-ink-500">jiā yóu — courage, donne tout !</p>
        </VStack>
      </VStack>

      <Button size="lg" block variant="primary" onClick={onFinish}>
        Entrer dans Sinora Learn
      </Button>
    </VStack>
  );
}
