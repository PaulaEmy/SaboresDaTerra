import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { useTheme } from '@/hooks/use-theme';
import { homeStyles } from '@/styles/home.styles';

export default function HomeScreen() {
  const { signOut } = useAppState();
  const colors = useTheme();
  const borderWidth = colors.highContrast ? 2 : 1;

  const [error, setError] = useState('');

  async function continueAsVisitor() {
    try {
      await signOut();
      router.replace('/app-home');
    } catch (signOutError) {
      setError(
        signOutError instanceof Error
          ? signOutError.message
          : 'Não foi possível iniciar como visitante.',
      );
    }
  }

  return (
    <View
      style={[
        homeStyles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <SafeAreaView
        style={[
          homeStyles.safeArea,
          { backgroundColor: colors.background },
        ]}
      >
        <View style={homeStyles.content}>
          <View
            style={[
              homeStyles.mark,
              {
                backgroundColor: colors.primary,
                borderColor: colors.border,
                borderWidth,
              },
            ]}
          >
            <AppIcon
              name="chef-hat"
              size={35}
              color={colors.buttonText}
            />
          </View>

          <Text
            style={[
              homeStyles.eyebrow,
              { color: colors.textSecondary },
            ]}
          >
            CULINÁRIA COM RAÍZES
          </Text>

          <Text
            style={[
              homeStyles.title,
              { color: colors.text },
            ]}
          >
            Sabores da Terra
          </Text>

          <Text
            style={[
              homeStyles.description,
              { color: colors.textSecondary },
            ]}
          >
            Receitas de estação, ingredientes de verdade e histórias que
            passam de cozinha em cozinha.
          </Text>

          <View
            style={[
              homeStyles.divider,
              { backgroundColor: colors.border },
            ]}
          />
        </View>

        <View style={homeStyles.actions}>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              homeStyles.primaryButton,
              {
                backgroundColor: colors.primary,
                borderColor: colors.border,
                borderWidth,
              },
              pressed && { opacity: 0.7 },
            ]}
            onPress={() => router.push('/login')}
          >
            <Text
              style={[
                homeStyles.primaryButtonLabel,
                { color: colors.buttonText },
              ]}
            >
              ENTRAR
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              homeStyles.secondaryButton,
              {
                backgroundColor: colors.backgroundElement,
                borderColor: colors.border,
                borderWidth,
              },
              pressed && { opacity: 0.7 },
            ]}
            onPress={() => router.push('/signup')}
          >
            <Text
              style={[
                homeStyles.secondaryButtonLabel,
                { color: colors.text },
              ]}
            >
              CRIAR MINHA CONTA
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => void continueAsVisitor()}
            style={({ pressed }) => pressed && { opacity: 0.7 }}
          >
            <Text
              style={[
                homeStyles.accountLink,
                { color: colors.primary },
              ]}
            >
              Explorar como visitante
            </Text>
          </Pressable>

          {error ? (
            <Text
              accessibilityRole="alert"
              style={[
                homeStyles.error,
                { color: colors.primary },
              ]}
            >
              {error}
            </Text>
          ) : null}
        </View>
      </SafeAreaView>
    </View>
  );
}