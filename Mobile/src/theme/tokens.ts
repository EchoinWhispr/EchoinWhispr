export const palette = {
  // Void Black Canvas
  bg: '#030305',
  bgSecondary: '#08080c',
  void: '#030305',
  
  // Liquid Glass Surfaces
  surface: '#0f0f14',
  surfaceHighlight: '#16161f',
  surfaceActive: '#1e1e2b',
  liquidGlass: 'rgba(20, 20, 26, 0.72)',
  liquidGlassThick: 'rgba(28, 28, 38, 0.85)',
  liquidSurfaceThin: 'rgba(255, 255, 255, 0.04)',
  liquidSurfaceThick: 'rgba(255, 255, 255, 0.08)',
  
  // Specular Refraction & Rim Borders
  border: 'rgba(255, 255, 255, 0.09)',
  borderLight: 'rgba(255, 255, 255, 0.16)',
  rimHighlight: 'rgba(255, 255, 255, 0.24)',
  rimShadow: 'rgba(0, 0, 0, 0.55)',
  borderActive: 'rgba(14, 165, 233, 0.45)',
  
  // Typography
  text: '#ffffff',
  textSecondary: '#94a3b8',
  textTertiary: '#64748b',
  textInverse: '#030305',
  
  // Brand Caustics (Sky Blue & Creative Magenta)
  primary: '#0ea5e9',
  primaryHover: '#38bdf8',
  primaryMuted: 'rgba(14, 165, 233, 0.15)',
  causticBlue: '#0ea5e9',
  glowBlue: 'rgba(14, 165, 233, 0.32)',
  
  magenta: '#E000FF',
  magentaHover: '#eb33ff',
  magentaMuted: 'rgba(224, 0, 255, 0.15)',
  causticMagenta: '#E000FF',
  glowMagenta: 'rgba(224, 0, 255, 0.32)',

  // Secondary Accents
  cyan: '#06b6d4',
  cyanMuted: 'rgba(6, 182, 212, 0.15)',
  
  emerald: '#10b981',
  emeraldMuted: 'rgba(16, 185, 129, 0.15)',
  
  rose: '#f43f5e',
  roseMuted: 'rgba(244, 63, 94, 0.15)',
  
  amber: '#f59e0b',
  amberMuted: 'rgba(245, 158, 11, 0.15)',
  
  purple: '#8b5cf6',
  purpleMuted: 'rgba(139, 92, 246, 0.15)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radii = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  xxl: 28,
  full: 9999,
} as const;

export const fontSizes = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;
