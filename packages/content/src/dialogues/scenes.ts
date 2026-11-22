import type { DialogueScene } from '../types';

export const DIALOGUES: DialogueScene[] = [
  {
    id: 'restaurant-order',
    slug: 'commander-au-restaurant',
    title: 'Commander un thé',
    subtitle: 'Petit restaurant de quartier, Shanghai',
    description:
      'Tu entres dans une maison de thé. La patronne te salue. À toi de jouer.',
    icon: 'tea',
    tone: 'accent',
    difficulty: 'starter',
    estimatedMinutes: 4,
    storyId: 'restaurant-order',
    city: 'Shanghai',
    characterIds: ['liu'],
  },
  {
    id: 'taxi-ride',
    slug: 'prendre-un-taxi',
    title: "Taxi vers l'hôtel",
    subtitle: 'Soir, gare de Pékin',
    description:
      'Il fait nuit, tu cherches un taxi. Le chauffeur démarre. Tu lui dis où aller.',
    icon: 'taxi',
    tone: 'success',
    difficulty: 'easy',
    estimatedMinutes: 5,
    storyId: 'taxi-ride',
    city: 'Beijing',
    characterIds: ['wang'],
  },
  {
    id: 'airport-arrival',
    slug: 'arrivee-aeroport',
    title: 'Arrivee a Pekin',
    subtitle: 'Hall des arrivees, Yuán t\'accueille',
    description:
      "Tu sors de l'avion. Ton ami Yuán t'attend. Il faut recuperer les bagages et trouver un transport.",
    icon: 'airplane',
    tone: 'primary',
    difficulty: 'starter',
    estimatedMinutes: 5,
    storyId: 'airport-arrival',
    city: 'Beijing',
    characterIds: ['yuan'],
  },
  {
    id: 'market-haggle',
    slug: 'marche-negocier',
    title: 'Negocier au marche',
    subtitle: 'Marche de Qingping, Guangzhou',
    description:
      "Stand de the de M. Chen. Le prix annonce n'est jamais le bon. A toi de jouer.",
    icon: 'shopping',
    tone: 'muted',
    difficulty: 'medium',
    estimatedMinutes: 5,
    storyId: 'market-haggle',
    city: 'Guangzhou',
    characterIds: ['chen'],
  },
];

export const DIALOGUE_BY_SLUG: Record<string, DialogueScene> = Object.fromEntries(
  DIALOGUES.map((d) => [d.slug, d]),
);
