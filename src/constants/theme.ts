
import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  brandGreen: '#28551D',
  cream: '#FCFAF5',
  clay: '#C9704D',
  muted: '#8A8A8A',

  light: {
    text: '#20251F',
    background: '#FAF8F1',
    backgroundElement: '#EEF0E8',
    backgroundSelected: '#DDE7D8',
    textSecondary: '#6F766D',
  },

  dark: {
    text: '#F6F4ED',
    background: '#17231B',
    backgroundElement: '#243129',
    backgroundSelected: '#334538',
    textSecondary: '#C1C9BF',
  },

  // Alto contraste no tema claro
  highContrast: {
    text: '#000000',
    background: '#FFFFFF',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E6F0E8',
    textSecondary: '#202020',
    primary: '#174A24',
    border: '#000000',
    buttonText: '#FFFFFF',
  },

  // Alto contraste no tema escuro
  highContrastDark: {
    text: '#FFFFFF',
    background: '#000000',
    backgroundElement: '#1A1A1A',
    backgroundSelected: '#263D2D',
    textSecondary: '#E0E0E0',
    primary: '#8FCB79',
    border: '#8FCB79',
    buttonText: '#000000',
  },
} as const;

export type ThemeColor =
  keyof typeof Colors.light &
  keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },

  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },

  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset =
  Platform.select({ ios: 50, android: 80 }) ?? 0;

export const MaxContentWidth = 800;
