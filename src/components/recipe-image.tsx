
import { useState } from 'react';

import {
  Image,
  View,
  type ImageStyle,
  type StyleProp,
} from 'react-native';

import { AppIcon } from '@/components/app-icon';

type RecipeImageProps = {
  uri: string;
  style: StyleProp<ImageStyle>;
  iconSize?: number;
  description?: string;
};

export function RecipeImage({
  uri,
  style,
  iconSize = 30,
  description = 'Imagem da receita',
}: RecipeImageProps) {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable || !uri) {
    return (
      <View
        style={[
          style,
          {
            backgroundColor: '#333333',
            alignItems: 'center',
            justifyContent: 'center',
          },
        ]}
        accessible
        accessibilityRole="image"
        accessibilityLabel={
          `Imagem indisponível. ${description}`
        }
      >
        <AppIcon
          name="chef-hat"
          size={iconSize}
          color="#FFFFFF"
        />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={style}
      resizeMode="cover"
      accessible
      accessibilityRole="image"
      accessibilityLabel={description}
      accessibilityHint="Descrição visual da receita."
      onError={() => setUnavailable(true)}
    />
  );
}
