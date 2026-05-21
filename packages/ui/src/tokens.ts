/**
 * Design tokens for Sinora Learn.
 *
 * Brand voice: voyage en Chine, chaleureux, premium, mobile-native.
 * Palette: rouges/oranges inspirés lanternes + jades/teals modernes + neutres profonds.
 */

export const colors = {
  // Brand primary : Cinnabar / lantern red
  brand: {
    50: '#fff4ef',
    100: '#ffe1d3',
    200: '#ffbea1',
    300: '#ff9469',
    400: '#ff6a3d',
    500: '#e8462a',
    600: '#c5331e',
    700: '#9c281a',
    800: '#71211a',
    900: '#4a1611',
  },
  // Accent : Jade / Imperial teal
  jade: {
    50: '#effaf5',
    100: '#d6f1e2',
    200: '#aee2c8',
    300: '#76cda6',
    400: '#3bb285',
    500: '#1e9970',
    600: '#16785a',
    700: '#13614a',
    800: '#114c3c',
    900: '#0d3a2f',
  },
  // Accent : Golden / Imperial yellow
  gold: {
    50: '#fff9ec',
    100: '#fff0c6',
    200: '#ffdf86',
    300: '#ffc848',
    400: '#ffae1f',
    500: '#f08a07',
    600: '#c66704',
    700: '#9a4d09',
    800: '#7d3e0e',
    900: '#67340f',
  },
  // Neutrals : deep ink / paper
  ink: {
    50: '#f7f6f3',
    100: '#ecebe5',
    200: '#d9d6cb',
    300: '#b8b3a4',
    400: '#8c8674',
    500: '#6a6555',
    600: '#4e4a3e',
    700: '#39362d',
    800: '#26241e',
    900: '#171612',
  },
  semantic: {
    success: '#1e9970',
    warning: '#ffae1f',
    error: '#e8462a',
    info: '#3b82f6',
  },
} as const;

export const radius = {
  sm: '0.375rem',
  md: '0.625rem',
  lg: '1rem',
  xl: '1.5rem',
  pill: '9999px',
} as const;

export const shadows = {
  card: '0 6px 24px -8px rgba(74, 22, 17, 0.15), 0 2px 6px -2px rgba(74, 22, 17, 0.08)',
  pop: '0 18px 50px -16px rgba(232, 70, 42, 0.45)',
  lift: '0 10px 30px -12px rgba(23, 22, 18, 0.25)',
} as const;

export const spring = {
  soft: { type: 'spring', stiffness: 220, damping: 26 },
  pop: { type: 'spring', stiffness: 380, damping: 22 },
  gentle: { type: 'spring', stiffness: 140, damping: 18 },
} as const;
