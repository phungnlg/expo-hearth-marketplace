// Hearth design tokens - warm, human, earthy direction.
// Mirrors the Hearth iOS design (Bricolage Grotesque + Hanken Grotesk).
export const HC = {
  // Core
  ink: '#2B2520',
  inkSoft: '#5C5347',
  muted: '#8C8276',
  mutedLight: '#A39A8C',
  hairline: '#EBE1D3',

  // Surfaces
  bg: '#FAF6EF',
  card: '#FFFFFF',
  surfaceWarm: '#F0E7DA',
  surfaceSand: '#F4E3D8',

  // Brand accents
  terracotta: '#BE5B3A',
  terracottaDeep: '#B5603E',
  sage: '#5B7560',
  forest: '#3F5946',
  gold: '#D99A3C',
  peach: '#E9B187',

  sageTint: '#E3EBE2',
  goldTint: '#FBEFE2',
} as const;

// Translucent helpers
export const alpha = (hex: string, a: number): string => {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

export const Fonts = {
  display: 'BricolageGrotesque_600SemiBold',
  displayBold: 'BricolageGrotesque_700Bold',
  body: 'HankenGrotesk_400Regular',
  bodyMedium: 'HankenGrotesk_500Medium',
  bodySemi: 'HankenGrotesk_600SemiBold',
  bodyBold: 'HankenGrotesk_700Bold',
} as const;
