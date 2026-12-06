import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { useAppState } from '@/components/app-state';
import { AppIcon } from '@/components/app-icon';
import { useTheme } from '@/hooks/use-theme';
import { appStyles } from '@/styles/app.styles';

export default function OfflineRecipesScreen() {
  const { user, offlineRecipes, offlineSyncError, removeOfflineRecipe } =
    useAppState();

  const colors = useTheme();
  const borderWidth = colors.highContrast ? 2 : 1;

  const themedCard = {
    backgroundColor: colors.backgroundElement,
    borderColor: colors.border,
    borderWidth,
  };

  const themedText = { color: colors.text };
  const themedSecondaryText = { color: colors.textSecondary };

  const [error, setError] = useState('');

  async function handleRemove(recipeId: string) {
    setError('');

    try {
      await removeOfflineRecipe(recipeId);
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : 'Não foi possível remover a receita offline.',
      );
    }
  }

  return (
    <View style={[appStyles.screen, { backgroundColor: colors.background }]}>
      <SafeAreaView
        style={[appStyles.safeArea, { backgroundColor: colors.background }]}
        edges={['top']}
      >
        <ScrollView
          contentContainerStyle={[
            appStyles.scrollContent,
            { backgroundColor: colors.background },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[appStyles.userName, themedText]}>
            Receitas offline
          </Text>

          {!user ? (
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                appStyles.visitorCard,
                themedCard,
                pressed && { opacity: 0.7 },
              ]}
              onPress={() => router.push('/login')}
            >
              <View
                style={[
                  appStyles.visitorIcon,
                  {
                    backgroundColor: colors.backgroundSelected,
                    borderColor: colors.border,
                    borderWidth,
                  },
                ]}
              >
                <AppIcon name="user" size={20} color={colors.primary} />
              </View>

              <View style={appStyles.visitorCopy}>
                <Text style={[appStyles.visitorTitle, themedText]}>
                  Acesso offline com conta
                </Text>

                <Text
                  style={[
                    appStyles.visitorDescription,
                    themedSecondaryText,
                  ]}
                >
                  Entre para salvar receitas e consultá-las sem conexão.
                </Text>
              </View>

              <AppIcon
                name="chevron-right"
                size={19}
                color={colors.textSecondary}
              />
            </Pressable>
          ) : null}

          <Text style={[appStyles.featureMeta, themedSecondaryText]}>
            As receitas salvas ficam disponíveis sem conexão com ingredientes
            e modo de preparo. Fotos, vídeos, áudio e interações precisam de
            internet.
          </Text>

          {user && (offlineSyncError || error) ? (
            <View style={[themedCard, { padding: 12, borderRadius: 12 }]}>
              <Text
                accessibilityRole="alert"
                style={[appStyles.emptyState, { color: colors.primary }]}
              >
                {error || offlineSyncError}
              </Text>
            </View>
          ) : null}

          {offlineRecipes.map((recipe) => (
            <View
              key={recipe.id}
              style={[
                appStyles.offlineRecipeCard,
                themedCard,
              ]}
            >
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  { flex: 1 },
                  pressed && { opacity: 0.7 },
                ]}
                onPress={() =>
                  router.push({
                    pathname: '/recipe/[id]',
                    params: { id: recipe.id },
                  })
                }
              >
                <Text style={[appStyles.smallTitle, themedText]}>
                  {recipe.title}
                </Text>

                <Text style={[appStyles.featureMeta, themedSecondaryText]}>
                  {recipe.prepTimeMinutes} min · {recipe.difficulty} ·{' '}
                  {recipe.ingredients.length} ingredientes
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Remover ${recipe.title} das receitas offline`}
                onPress={() => void handleRemove(recipe.id)}
                style={({ pressed }) => pressed && { opacity: 0.7 }}
              >
                <Text
                  style={[
                    appStyles.offlineRemove,
                    { color: colors.primary },
                  ]}
                >
                  Remover
                </Text>
              </Pressable>
            </View>
          ))}

          {user && offlineRecipes.length === 0 ? (
            <View style={[themedCard, { padding: 16, borderRadius: 12 }]}>
              <Text style={[appStyles.emptyState, themedSecondaryText]}>
                Nenhuma receita salva para acesso offline.
              </Text>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <AppBottomNav />
    </View>
  );
}