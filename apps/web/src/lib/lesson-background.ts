import type { LessonBackground } from '@sinora-learn/content';

/**
 * Map LessonBackground vers tone Hero. Permet de colorer l'intro et
 * le result selon l'ambiance de la lecon.
 */
export type HeroTone = 'primary' | 'accent' | 'jade' | 'gold' | 'ink';

export const BACKGROUND_TONE: Record<LessonBackground, HeroTone> = {
  teahouse: 'jade',
  street: 'primary',
  metro: 'accent',
  market: 'gold',
  hotel: 'ink',
  park: 'accent',
  office: 'ink',
  restaurant: 'jade',
};

export function backgroundTone(bg?: LessonBackground): HeroTone {
  return bg ? BACKGROUND_TONE[bg] : 'primary';
}

/** Court flavor descriptif du decor. */
export const BACKGROUND_FLAVOR: Record<LessonBackground, string> = {
  teahouse: 'Maison de the. Vapeur, comptoir en bois, conversations basses.',
  street: 'Rue de quartier. Klaxons, motos, neons clignotants.',
  metro: 'Station de metro. Annonces, tourniquets, lumiere blanche.',
  market: 'Marche. Cris des vendeurs, etals colores, odeur d\'epices.',
  hotel: 'Lobby d\'hotel. Comptoir poli, voix feutrees.',
  park: 'Parc. Tai chi du matin, enfants qui courent.',
  office: 'Bureau. Open space, ecrans, cafes.',
  restaurant: 'Petite gargote. Cuisine ouverte, vapeur, voix qui appellent.',
};

export function backgroundFlavor(bg?: LessonBackground): string | undefined {
  if (!bg) return undefined;
  return BACKGROUND_FLAVOR[bg];
}
