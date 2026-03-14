'use client';

import { motion } from 'framer-motion';
import { Button, Mascot, VStack } from '@sinora-learn/ui';

export function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <VStack gap={6} className="flex-1 justify-between pt-6">
      <VStack gap={5}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
          className="flex justify-center"
        >
          <Mascot mood="wave" size={180} />
        </motion.div>

        <VStack gap={3} className="text-center">
          <h1 className="display-text text-4xl font-bold text-ink-900">你好 !</h1>
          <p className="text-lg leading-snug text-ink-700">
            Bienvenue. Je m'appelle <span className="font-semibold text-brand-600">Mei</span>.
            <br />
            Je vais t'accompagner pas à pas dans ton apprentissage du chinois.
          </p>
          <p className="text-sm text-ink-500">
            Quelques questions rapides pour calibrer ton parcours, puis on commence.
          </p>
        </VStack>
      </VStack>

      <Button size="lg" block onClick={onNext}>
        C'est parti
      </Button>
    </VStack>
  );
}
