
import { View, type ViewProps } from 'react-native';

import { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  type?: ThemeColor;
};

export function ThemedView({
  style,
  lightColor,
  darkColor,
  type = 'background',
  ...otherProps
}: ThemedViewProps) {
  const theme = useTheme();

  const backgroundColor = theme.highContrast
    ? theme[type]
    : theme.highContrast === false && type === 'background'
      ? theme.background
      : theme[type];

  return (
    <View
      {...otherProps}
      style={[
        { backgroundColor },
        style,
      ]}
    />
  );
}
