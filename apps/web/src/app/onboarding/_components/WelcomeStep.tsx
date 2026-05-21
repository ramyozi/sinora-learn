'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { RiveMascotte } from '@/components/rive/RiveMascotte';
import { HanziText } from '@/components/tts';

export function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-6 pt-6">
      <div className="flex flex-col gap-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
          className="flex justify-center"
        >
          <RiveMascotte mood="wave" size={180} />
        </motion.div>

        <div className="flex flex-col gap-3 text-center">
          <HanziText
            text="你好"
            as="h1"
            className="display-text text-4xl font-bold text-foreground"
          />
          <p className="text-lg leading-snug text-foreground">
            Bienvenue. Je m&apos;appelle <span className="font-semibold text-primary">Mei</span>.
            <br />
            Je vais t&apos;accompagner pas à pas dans ton apprentissage du chinois.
          </p>
          <p className="text-sm text-muted-foreground">
            Quelques questions rapides pour calibrer ton parcours, puis on commence.
          </p>
        </div>
      </div>

      <Button size="lg" block onClick={onNext}>
        C&apos;est parti
      </Button>
    </div>
  );
}
