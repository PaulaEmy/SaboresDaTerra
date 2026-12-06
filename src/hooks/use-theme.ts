
import { Colors } from '@/constants/theme';
import { useAppPreferences } from '@/services/app-preferences';

export function useTheme() {
  const { resolvedScheme, preferences } = useAppPreferences();

  // Escolhe a paleta de acordo com o tema atual.
  const highContrastColors =
    resolvedScheme === 'dark'
      ? Colors.highContrastDark
      : Colors.highContrast;

  // Decide quais cores serão utilizadas.
  const colors = preferences.highContrast
    ? highContrastColors
    : Colors[resolvedScheme];

  const primary = preferences.highContrast
    ? highContrastColors.primary
    : resolvedScheme === 'dark'
      ? '#A8C995'
      : Colors.brandGreen;

  const buttonText = preferences.highContrast
    ? highContrastColors.buttonText
    : resolvedScheme === 'dark'
      ? '#17231B'
      : '#FFFFFF';

  return {
    ...colors,

    brandGreen: Colors.brandGreen,
    cream: Colors.cream,
    clay: Colors.clay,
    muted: Colors.muted,

    primary,

    border: preferences.highContrast
      ? highContrastColors.border
      : resolvedScheme === 'dark'
        ? '#536257'
        : '#D5D9D0',

    buttonText,

    accessibilityMode: preferences.accessibilityMode,
    highContrast: preferences.highContrast,
  };
}
