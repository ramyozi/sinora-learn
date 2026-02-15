import type { CultureCard } from './types';

export const CULTURE_CARDS: CultureCard[] = [
  {
    id: 'wechat-everywhere',
    title: 'WeChat partout',
    emoji: '📱',
    body: 'WeChat ne sert pas qu\'à discuter. C\'est aussi le moyen de paiement par défaut, le réseau social, le wallet, le système d\'identification. Sans WeChat Pay ou Alipay, payer en espèces devient l\'exception.',
    category: 'apps',
  },
  {
    id: 'no-tipping',
    title: 'On ne donne pas de pourboire',
    emoji: '🚫',
    body: 'Au restaurant ou en taxi, le pourboire n\'existe pas. Insister peut mettre la personne mal à l\'aise. Un sourire et un 谢谢 suffisent largement.',
    category: 'etiquette',
  },
  {
    id: 'spicy-warning',
    title: 'Préviens si tu ne supportes pas le piquant',
    emoji: '🌶️',
    body: 'Dans certaines provinces (Sichuan, Hunan), le piquant est la norme. Dire 不要辣 (bú yào là) au moment de commander t\'évite bien des surprises.',
    category: 'food',
  },
  {
    id: 'didi-vs-taxi',
    title: 'DiDi plutôt que taxi de rue',
    emoji: '🚕',
    body: 'L\'équivalent local d\'Uber. Plus simple : la destination est entrée à l\'avance, pas besoin d\'expliquer en chinois. Disponible dans presque toutes les grandes villes.',
    category: 'transport',
  },
  {
    id: 'lucky-eight',
    title: 'Le 8 porte chance',
    emoji: '🎱',
    body: 'Le chiffre 8 (八, bā) ressemble au mot pour « prospérité ». Tu le verras partout : prix se terminant en 8, numéros de chambre, plaques d\'immatriculation. À l\'inverse, le 4 (四, sì) sonne comme « mort » et est souvent évité.',
    category: 'travel-tip',
  },
];
