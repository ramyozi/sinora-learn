import type { Lesson } from './types';

export const LESSONS: Lesson[] = [
  {
    id: 'first-words',
    slug: 'premiers-mots',
    title: 'Premiers mots',
    subtitle: 'Bonjour, merci, au revoir',
    category: 'greetings',
    difficulty: 'starter',
    description:
      "Les briques de base de toute interaction. Tu les utiliseras dès l'aéroport.",
    icon: 'greetings',
    tone: 'primary',
    xpReward: 30,
    wordIds: ['g-hello', 'g-thanks', 'g-please', 'g-sorry', 'g-bye', 'g-name'],
  },
  {
    id: 'restaurant-survival',
    slug: 'au-restaurant',
    title: 'Au restaurant',
    subtitle: 'Commander, payer, apprécier',
    category: 'restaurant',
    difficulty: 'easy',
    description:
      "Ne plus pointer un plat au hasard. Demander ce que tu veux, exprimer tes préférences.",
    icon: 'restaurant',
    tone: 'accent',
    xpReward: 50,
    wordIds: [
      'r-menu',
      'r-water',
      'r-tea',
      'r-rice',
      'r-noodles',
      'r-spicy',
      'r-notspicy',
      'r-iwant',
      'r-bill',
      'r-delicious',
    ],
  },
  {
    id: 'transport-essentials',
    slug: 'transports',
    title: 'Se déplacer',
    subtitle: 'Taxi, métro, train',
    category: 'transport',
    difficulty: 'easy',
    description:
      "De l'aéroport à ton hôtel, puis à l'autre bout du pays. Les mots qui te font avancer.",
    icon: 'transport',
    tone: 'success',
    xpReward: 50,
    wordIds: ['t-taxi', 't-metro', 't-train', 't-station', 't-airport', 't-ticket', 't-goto', 't-here', 't-stop'],
  },
  {
    id: 'numbers-1-10',
    slug: 'chiffres-1-10',
    title: 'Chiffres 1 à 10',
    subtitle: 'Les fondations',
    category: 'numbers',
    difficulty: 'starter',
    description:
      "Indispensable pour le prix, l'étage, l'heure, le numéro de table.",
    icon: 'numbers',
    tone: 'muted',
    xpReward: 40,
    wordIds: ['n-1', 'n-2', 'n-3', 'n-4', 'n-5', 'n-6', 'n-7', 'n-8', 'n-9', 'n-10'],
  },
  {
    id: 'payment-modern',
    slug: 'paiement',
    title: 'Payer en Chine',
    subtitle: 'WeChat, Alipay, espèces',
    category: 'payment',
    difficulty: 'easy',
    description:
      'Comprendre le combien et choisir comment payer dans un pays passé au tout-mobile.',
    icon: 'payment',
    tone: 'primary',
    xpReward: 40,
    wordIds: ['p-howmuch', 'p-money', 'p-yuan', 'p-wechat', 'p-alipay', 'p-cash'],
  },
  {
    id: 'directions',
    slug: 'demander-son-chemin',
    title: 'Demander son chemin',
    subtitle: 'Où, gauche, droite',
    category: 'directions',
    difficulty: 'easy',
    description:
      "Pas besoin de comprendre toute la réponse : savoir poser la question est déjà 80% du chemin.",
    icon: 'directions',
    tone: 'success',
    xpReward: 40,
    wordIds: ['d-where', 'd-toilet', 'd-left', 'd-right', 'd-straight'],
  },
];

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((l) => [l.id, l]),
);

export const LESSON_BY_SLUG: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((l) => [l.slug, l]),
);
