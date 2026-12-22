import type { LearningPath } from './types';

/**
 * Parcours principal : voyageur arrivant en Chine.
 * Reuse des lessons et dialogues existants. Sans contenu nouveau.
 */
export const TRAVEL_SURVIVAL_PATH: LearningPath = {
  id: 'travel-survival',
  slug: 'survie-voyageur',
  title: 'Survie voyageur',
  subtitle: 'De la sortie de l\'avion au premier the partage',
  description:
    "Le parcours par defaut. Couvre les premiers reflexes : politesse, transport, paiement, restaurant. Les dialogues mettent les mots en situation.",
  tone: 'primary',
  estimatedHours: 6,
  chapters: [
    {
      id: 'arrival',
      title: 'Arrivee',
      subtitle: 'Aeroport et premiers contacts',
      icon: 'airplane',
      tone: 'primary',
      units: [
        { kind: 'lesson', lessonId: 'first-words' },
        { kind: 'dialogue', dialogueId: 'airport-arrival' },
      ],
    },
    {
      id: 'transport',
      title: 'Se deplacer',
      subtitle: 'Taxi, metro, gare',
      icon: 'transport',
      tone: 'success',
      units: [
        { kind: 'lesson', lessonId: 'transport-essentials' },
        { kind: 'dialogue', dialogueId: 'taxi-ride' },
      ],
    },
    {
      id: 'numbers-money',
      title: 'Chiffres et argent',
      subtitle: 'Comprendre combien et comment payer',
      icon: 'payment',
      tone: 'primary',
      units: [
        { kind: 'lesson', lessonId: 'numbers-1-10' },
        { kind: 'lesson', lessonId: 'payment-modern' },
      ],
    },
    {
      id: 'eating',
      title: 'Manger',
      subtitle: 'Commander, payer, savourer',
      icon: 'restaurant',
      tone: 'accent',
      units: [
        { kind: 'lesson', lessonId: 'restaurant-survival' },
        { kind: 'dialogue', dialogueId: 'restaurant-order' },
      ],
    },
    {
      id: 'navigating',
      title: 'Demander son chemin',
      icon: 'directions',
      tone: 'success',
      units: [
        { kind: 'lesson', lessonId: 'directions' },
        {
          kind: 'milestone',
          title: 'Voyageur autonome',
          description: 'Tu peux maintenant te debrouiller en ville sans pointer du doigt.',
        },
      ],
    },
    {
      id: 'haggle',
      title: 'Negocier',
      subtitle: 'Marche et petits achats',
      icon: 'shopping',
      tone: 'muted',
      units: [{ kind: 'dialogue', dialogueId: 'market-haggle' }],
    },
  ],
};
