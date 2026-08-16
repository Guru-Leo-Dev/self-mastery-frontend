export type ThemeName = 'gold' | 'woody' | 'creamy' | 'funky' | 'futuristic'
export type ThemeMode = 'light' | 'dark'

export interface ThemeSwatch {
  background: string
  surface: string
  accent: string
}

export interface ThemeMeta {
  name: ThemeName
  label: string
  description: string
  swatches: Record<ThemeMode, ThemeSwatch>
}

export const THEMES: ThemeMeta[] = [
  {
    name: 'gold',
    label: 'Royal Gold',
    description: 'The original: near-black, gold accents, Playfair Display.',
    swatches: {
      dark: { background: '#0B0B0D', surface: '#151518', accent: '#C9A227' },
      light: { background: '#FAF8F4', surface: '#FFFFFF', accent: '#B08D1F' },
    },
  },
  {
    name: 'woody',
    label: 'Royal Woody',
    description: 'Mahogany, walnut, and warm bronze. Old library energy.',
    swatches: {
      dark: { background: '#1A1410', surface: '#241D17', accent: '#C08552' },
      light: { background: '#F5EDE1', surface: '#FFFBF3', accent: '#8B5A2B' },
    },
  },
  {
    name: 'creamy',
    label: 'Creamy',
    description: 'Soft cream, caramel, and terracotta. Cozy and warm.',
    swatches: {
      dark: { background: '#241F1A', surface: '#2E2822', accent: '#E8B87A' },
      light: { background: '#FFF8F0', surface: '#FFFFFF', accent: '#C97C3D' },
    },
  },
  {
    name: 'funky',
    label: 'Funky',
    description: 'Magenta and electric purple. Bold, playful, loud.',
    swatches: {
      dark: { background: '#14101F', surface: '#1F1830', accent: '#E0218A' },
      light: { background: '#FDF6FF', surface: '#FFFFFF', accent: '#B0179C' },
    },
  },
  {
    name: 'futuristic',
    label: 'Futuristic',
    description: 'Cyan on near-black slate. Cool, sharp, sci-fi.',
    swatches: {
      dark: { background: '#05080D', surface: '#0C121B', accent: '#00C2D1' },
      light: { background: '#F0F6FA', surface: '#FFFFFF', accent: '#0089A8' },
    },
  },
]

export function getThemeMeta(name: ThemeName): ThemeMeta {
  return THEMES.find((t) => t.name === name) ?? THEMES[0]
}
