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
    mission: 'Pouvoir te presenter et remercier sans hesiter',
    sceneIntro:
      "Tu sors de l'avion. Le hall des arrivees bourdonne. Le premier visage que tu croises te sourit. Le bon premier mot peut tout changer.",
    companionId: 'mei',
    background: 'street',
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
    mission: 'Commander un plat et boisson, regler l\'addition',
    sceneIntro:
      "Une petite gargote de quartier. Vapeur, odeur d'aniseto, conversations qui se chevauchent. Tu prends la carte. Tu dois choisir.",
    companionId: 'liu',
    background: 'restaurant',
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
    mission: 'Indiquer une destination et descendre au bon endroit',
    sceneIntro:
      "Trottoir d'une grande avenue. Klaxons, taxis qui filent, la lumiere baisse. Tu leves la main. Un taxi se range. Tu as deux secondes pour dire ou tu vas.",
    companionId: 'wang',
    background: 'street',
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
    mission: 'Compter de 1 a 10 sans hesitation',
    sceneIntro:
      "Marche de rue. Etages d'immeuble. Numero d'ascenseur. Heure de rendez-vous. Les chiffres rythment chaque journee. On les pose maintenant.",
    companionId: 'mei',
    background: 'market',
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
    mission: 'Demander le prix et payer par scan',
    sceneIntro:
      "Tout le monde a son telephone. Pas de cartes, pas de cash. Tu leves le tien, tu scannes le QR, tu confirmes. C'est juste a apprendre les bons mots autour.",
    companionId: 'mei',
    background: 'market',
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
    mission: 'Demander ou se trouve un lieu et comprendre l\'orientation',
    sceneIntro:
      "Tu es perdu dans une ruelle d'un vieux quartier. Pas de GPS, ton telephone vient de mourir. Tu vois quelqu'un. La question juste vaut mieux qu'une longue conversation.",
    companionId: 'yuan',
    background: 'street',
  },
  {
    id: 'metro-ticket',
    slug: 'acheter-billet-metro',
    title: 'Acheter un billet de metro',
    subtitle: 'Lignes, stations, codes QR',
    category: 'metro',
    difficulty: 'easy',
    description:
      'Les mots du metro chinois. De la borne au tourniquet, comprendre les annonces et trouver ton chemin.',
    icon: 'transport',
    tone: 'accent',
    xpReward: 45,
    wordIds: [
      'm-line',
      'm-transfer',
      'm-direction',
      'm-exit',
      'm-card',
      'm-qrcode',
      'wp-scan',
      'm-nextstop',
    ],
    mission: 'Trouver ta ligne, scanner ton QR, descendre a la bonne station',
    sceneIntro:
      "Hall d'une station de metro a Shanghai. Lumiere blanche, annonces vocales. Yuán te tend son telephone : il faut savoir lire la signaletique avant de scanner ton billet.",
    companionId: 'yuan',
    background: 'metro',
  },
  {
    id: 'tea-choice',
    slug: 'choisir-le-the',
    title: 'Choisir un the',
    subtitle: 'Vert, rouge, oolong, fleurs',
    category: 'restaurant',
    difficulty: 'easy',
    xpReward: 45,
    description:
      'Reconnaitre les grandes familles de the chinois et savoir demander ce que tu veux gouter.',
    icon: 'tea',
    tone: 'accent',
    wordIds: ['r-tea', 'r-hot', 'r-cold', 'r-sweet', 'r-thisone', 'p-howmuch', 'g-thanks'],
    mission: 'Demander un the precis et le commander chaud ou froid',
    sceneIntro:
      "Comptoir de la maison de the de Mme Liu. Boites en bois alignees, petits noms calligraphies. Elle t'attend, sourit. Tu peux dire 'ce the la' ou nommer la couleur. Les deux marchent.",
    companionId: 'liu',
    background: 'teahouse',
  },
];

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((l) => [l.id, l]),
);

export const LESSON_BY_SLUG: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((l) => [l.slug, l]),
);
