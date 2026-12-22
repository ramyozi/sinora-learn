import type { LearningPath } from './types';

/**
 * Parcours HSK1 : fondations academiques alignees HSK 1.
 * Pour ceux qui veulent passer le test plus tard.
 */
export const HSK1_FOUNDATIONS_PATH: LearningPath = {
  id: 'hsk1-foundations',
  slug: 'hsk1-foundations',
  title: 'HSK 1 fondations',
  subtitle: 'Vocabulaire et reflexes HSK 1',
  description:
    "Parcours focalise sur la liste officielle HSK 1. Greetings, pronoms, chiffres, particules. Toutes les lecons taggees hsk:1 dans un ordre logique.",
  tone: 'accent',
  estimatedHours: 4,
  chapters: [
    {
      id: 'pronouns-greetings',
      title: 'Salutations et pronoms',
      subtitle: 'La base de toute phrase',
      icon: 'greetings',
      tone: 'primary',
      units: [{ kind: 'lesson', lessonId: 'first-words' }],
    },
    {
      id: 'numbers',
      title: 'Chiffres 1 a 10',
      subtitle: 'Les chiffres avant tout',
      icon: 'numbers',
      tone: 'muted',
      units: [{ kind: 'lesson', lessonId: 'numbers-1-10' }],
    },
    {
      id: 'verbs-everyday',
      title: 'Verbes du quotidien',
      subtitle: 'Manger, boire, aller, regarder',
      icon: 'restaurant',
      tone: 'accent',
      units: [
        { kind: 'lesson', lessonId: 'restaurant-survival' },
        { kind: 'lesson', lessonId: 'transport-essentials' },
      ],
    },
    {
      id: 'money-payment',
      title: 'Payer en chinois',
      subtitle: 'Compter et regler',
      icon: 'payment',
      tone: 'primary',
      units: [{ kind: 'lesson', lessonId: 'payment-modern' }],
    },
    {
      id: 'directions',
      title: 'Orientation',
      icon: 'directions',
      tone: 'success',
      units: [
        { kind: 'lesson', lessonId: 'directions' },
        {
          kind: 'milestone',
          title: 'HSK 1 en vue',
          description: 'Tu as parcouru les briques HSK 1. Reste a renforcer via les revisions.',
        },
      ],
    },
  ],
};
