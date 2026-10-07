import type { CultureCard } from './types';

/**
 * Cartes culturelles — anecdotes et codes pratiques.
 *
 * Pas de longues explications académiques : juste ce qui sauve ou crée
 * une connexion en voyage. Une carte = une idée actionnable.
 */
export const CULTURE_CARDS: CultureCard[] = [
  // V1 — codes pratiques fondamentaux
  {
    id: 'wechat-everywhere',
    title: 'WeChat partout',
    icon: 'app',
    body: "WeChat ne sert pas qu'à discuter. C'est aussi le moyen de paiement par défaut, le réseau social, le wallet, le système d'identification. Sans WeChat Pay ou Alipay, payer en espèces devient l'exception.",
    category: 'apps',
  },
  {
    id: 'no-tipping',
    title: 'On ne donne pas de pourboire',
    icon: 'no',
    body: "Au restaurant ou en taxi, le pourboire n'existe pas. Insister peut mettre la personne mal à l'aise. Un sourire et un xièxie suffisent largement.",
    category: 'etiquette',
  },
  {
    id: 'spicy-warning',
    title: 'Préviens si tu ne supportes pas le piquant',
    icon: 'spice',
    body: "Dans certaines provinces (Sichuan, Hunan), le piquant est la norme. Dire bú yào là au moment de commander t'évite bien des surprises.",
    category: 'food',
  },
  {
    id: 'didi-vs-taxi',
    title: 'DiDi plutôt que taxi de rue',
    icon: 'rideshare',
    body: "L'équivalent local d'Uber. Plus simple : la destination est entrée à l'avance, pas besoin d'expliquer en chinois. Disponible dans presque toutes les grandes villes.",
    category: 'transport',
  },
  {
    id: 'lucky-eight',
    title: 'Le 8 porte chance',
    icon: 'lucky',
    body: "Le chiffre 8 (八, bā) ressemble au mot pour prospérité. Tu le verras partout : prix se terminant en 8, numéros de chambre, plaques d'immatriculation. À l'inverse, le 4 (四, sì) sonne comme mort et est souvent évité.",
    category: 'travel-tip',
  },

  // V2 — étiquette et codes sociaux
  {
    id: 'business-card-ritual',
    title: 'La carte de visite, à deux mains',
    icon: 'handshake',
    body: "Donner ou recevoir une carte de visite (名片) se fait à deux mains, légère inclinaison de tête. Prends le temps de la regarder avant de la ranger — la fourrer dans la poche sans la lire est mal vu, surtout en contexte pro.",
    category: 'etiquette',
  },
  {
    id: 'age-question',
    title: 'On peut te demander ton âge',
    icon: 'question',
    body: "Demander l'âge, le salaire ou la situation familiale n'est pas indiscret. C'est une façon de te situer socialement. Tu peux répondre vaguement ou rebondir avec humour — rarement froisser quelqu'un.",
    category: 'etiquette',
  },
  {
    id: 'elder-address',
    title: 'Appeler les aînés "tonton" ou "tata"',
    icon: 'family',
    body: "Adresser un commerçant plus âgé par 阿姨 (āyí, tata) ou 叔叔 (shūshu, tonton) est chaleureux et respectueux. Pour un chauffeur ou un artisan, 师傅 (shīfu, maître) marche partout.",
    category: 'etiquette',
  },
  {
    id: 'hotpot-ritual',
    title: 'Le hotpot, plat et rituel social',
    icon: 'hotpot',
    body: "Le 火锅 (huǒguō) se commande en duo : un bouillon piquant rouge, un blanc doux. Chacun cuit ses morceaux à son rythme. Sauces à composer soi-même au comptoir. Tu y passeras 2 heures, c'est le but.",
    category: 'food',
  },
  {
    id: 'tea-culture',
    title: 'Le thé, langage à part entière',
    icon: 'tea',
    body: "Tapoter deux doigts sur la table quand on te sert le thé = merci silencieux. Lever le couvercle légèrement = j'en veux encore. Dans une vraie maison de thé, on infuse plusieurs fois la même feuille.",
    category: 'food',
  },
  {
    id: 'mala-not-spicy',
    title: '麻辣 n\'est pas que "piquant"',
    icon: 'spice',
    body: "Le 麻 (má) du Sichuan engourdit la langue, ce n'est pas la même chose que 辣 (là, brûlure). 麻辣 combine les deux : c'est l'effet anesthésiant du poivre de Sichuan. Une fois essayé, on adore ou on déteste.",
    category: 'language',
    region: 'south',
  },
  {
    id: 'noodles-north-rice-south',
    title: 'Nouilles au nord, riz au sud',
    icon: 'rice',
    body: "Grossièrement : au nord du Yangtsé on mange du blé (nouilles, jiaozi, bao), au sud du riz. C'est une vraie fracture culturelle, pas un cliché. Demander des nouilles à Canton ou du riz à Xi'an n'est pas faux, juste un peu décalé.",
    category: 'regional',
  },

  // V2 — apps et internet
  {
    id: 'meituan-everything',
    title: 'Meituan, le couteau suisse',
    icon: 'app',
    body: "美团 fait livraison repas, courses, médicaments, taxi, billets, hôtel, salon de coiffure. Avec WeChat et Alipay, c'est le troisième pilier du quotidien numérique chinois.",
    category: 'apps',
  },
  {
    id: 'douyin-not-tiktok',
    title: 'Douyin ≠ TikTok',
    icon: 'app',
    body: "L'app chinoise s'appelle 抖音 (Douyin) et n'a pas le même contenu que TikTok international. Plus orientée e-commerce, lives de vente, contenus éducatifs. Pas accessible avec un compte étranger sans VPN inversé.",
    category: 'apps',
  },
  {
    id: 'great-firewall',
    title: 'Google, WhatsApp, Insta bloqués',
    icon: 'block',
    body: "Le Great Firewall bloque Google, WhatsApp, Instagram, Twitter/X, YouTube, Facebook, Wikipedia. Prévois un VPN installé AVANT d'arriver — beaucoup ne fonctionnent plus une fois sur place. Et ton roaming international contourne ce blocage.",
    category: 'internet',
  },
  {
    id: 'qr-everywhere',
    title: 'Le QR code, partout',
    icon: 'qr',
    body: "Menu de restaurant, ticket de métro, ajout de contact, paiement, vélo en libre-service, casier de bagage : tout passe par un scan. Garde ton téléphone chargé, c'est ta clé du quotidien.",
    category: 'internet',
  },
  {
    id: 'real-name-system',
    title: 'Inscription au nom réel',
    icon: 'id',
    body: "SIM, hôtel, train, vol intérieur : tout demande passeport ou ID chinoise. Le système 实名制 (shímíngzhì) trace toute activité numérique. Voyage léger côté données personnelles, ça reste suivi.",
    category: 'internet',
  },

  // V2 — modes de vie et superstitions
  {
    id: 'square-dancing',
    title: 'Les tatas dansent sur la place',
    icon: 'dance',
    body: "Vers 19h-21h, dans tous les parcs et places publiques, des groupes d'aînées (大妈, dàmā) dansent en chorégraphie sur des haut-parleurs. C'est leur réseau social IRL, leur sport, leur thérapie. Approche-toi, souris, on t'inclura parfois.",
    category: 'lifestyle',
  },
  {
    id: 'work-996',
    title: '996, la culture du surtravail',
    icon: 'work',
    body: "9h-21h, 6 jours sur 7. Le rythme imposé dans la tech chinoise. Discuté, contesté, parfois illégal, mais encore très répandu. Si tu travailles avec des partenaires chinois, leurs horaires ne sont pas les tiens.",
    category: 'lifestyle',
  },
  {
    id: 'red-everywhere',
    title: 'Le rouge, couleur du bonheur',
    icon: 'red',
    body: "Pour un mariage, le Nouvel An, la naissance, on offre du rouge (红, hóng). Les enveloppes rouges (红包, hóngbāo) contiennent de l'argent et se donnent à Noël chinois, anniversaires, fêtes. L'inverse — du blanc — est funéraire, jamais en cadeau.",
    category: 'superstition',
  },
  {
    id: 'gift-of-clock',
    title: 'Ne jamais offrir une horloge',
    icon: 'clock',
    body: "送钟 (sòng zhōng, offrir une horloge) sonne comme 送终 (assister aux funérailles). Tabou absolu. Évite aussi les couteaux (rupture), les chrysanthèmes (deuil), et les chaussures (l'autre part).",
    category: 'superstition',
  },

  // V2 — transport
  {
    id: 'high-speed-rail',
    title: 'Le TGV chinois, à essayer',
    icon: 'train',
    body: "Le réseau 高铁 (gāotiě) couvre tout le pays, jusqu'à 350 km/h. Plus simple et confortable que l'avion intérieur. Achète sur Trip.com ou directement en gare avec ton passeport. Arrive 30 min en avance pour le contrôle d'identité.",
    category: 'transport',
  },
];
