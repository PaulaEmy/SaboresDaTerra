
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { RecipeImage } from '@/components/recipe-image';
import { useAppState } from '@/components/app-state';
import { useTheme } from '@/hooks/use-theme';

import {
  getRecipeMediaUrl,
  listRecipes as loadRecipes,
  type RecipeSummary,
} from '@/services/auth-api';

import { appStyles } from '@/styles/app.styles';

export default function FavoriteListScreen() {
  const theme = useTheme();

  const { listId } = useLocalSearchParams<{ listId: string }>();

  const {
    user,
    savedLists,
    personalDataLoading,
    personalDataError,
    removeRecipeFromList,
  } = useAppState();

  const [recipes, setRecipes] = useState<RecipeSummary[]>([]);
  const [error, setError] = useState('');
  const [removingRecipeId, setRemovingRecipeId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    let active = true;

    loadRecipes()
      .then((items) => {
        if (active) {
          setRecipes(items);
        }
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Não foi possível carregar receitas.',
          );
        }
      });

    return () => {
      active = false;
    };
  }, [user]);

  const list = savedLists.find((item) => item.id === listId);

  const recipesInList = recipes.filter((recipe) =>
    list?.recipeIds.includes(recipe.id),
  );

  const colors = {
    background: theme.background,
    surface: theme.backgroundElement,
    selected: theme.backgroundSelected,
    text: theme.text,
    secondary: theme.textSecondary,
    primary: theme.primary,
    border: theme.border,
    buttonText: theme.buttonText,
  };

  async function handleRemoveRecipe(recipeId: string) {
    if (!listId || removingRecipeId) return;

    try {
      setRemovingRecipeId(recipeId);
      setError('');

      await removeRecipeFromList(recipeId, listId);
    } catch (removeError: unknown) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : 'Não foi possível remover a receita.',
      );
    } finally {
      setRemovingRecipeId(null);
    }
  }

  return (
    <View
      style={[
        appStyles.screen,
        { backgroundColor: colors.background },
      ]}
    >
      <SafeAreaView
        style={[
          appStyles.safeArea,
          { backgroundColor: colors.background },
        ]}
        edges={['top']}
      >
        <ScrollView
          contentContainerStyle={[
            appStyles.scrollContent,
            { paddingBottom: 110 },
          ]}
        >
          <View style={appStyles.sectionHeader}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              accessibilityHint="Retorna para a página de favoritos"
              hitSlop={10}
              style={{
                minWidth: 48,
                minHeight: 48,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onPress={() => router.back()}
            >
              <AppIcon
                name="arrow-left"
                size={22}
                color={colors.primary}
              />
            </Pressable>
          </View>

          <Text
            accessibilityRole="header"
            style={[
              appStyles.userName,
              { color: colors.text },
            ]}
          >
            {!user
              ? 'Suas listas'
              : list?.name ??
                (personalDataLoading
                  ? 'Carregando lista...'
                  : 'Lista não encontrada')}
          </Text>

          {!user ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Entre para ver suas listas"
              accessibilityHint="Abre a tela de login"
              style={[
                appStyles.visitorCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderWidth: theme.highContrast ? 2 : 1,
                },
              ]}
              onPress={() => router.push('/login')}
            >
              <View
                style={[
                  appStyles.visitorIcon,
                  { backgroundColor: colors.selected },
                ]}
              >
                <AppIcon
                  name="bookmark"
                  size={20}
                  color={colors.primary}
                />
              </View>

              <View style={appStyles.visitorCopy}>
                <Text
                  style={[
                    appStyles.visitorTitle,
                    { color: colors.text },
                  ]}
                >
                  Entre para ver suas listas
                </Text>

                <Text
                  style={[
                    appStyles.visitorDescription,
                    { color: colors.secondary },
                  ]}
                >
                  Suas receitas salvas aparecem aqui quando você
                  entra na conta.
                </Text>
              </View>

              <AppIcon
                name="chevron-right"
                size={19}
                color={colors.primary}
              />
            </Pressable>
          ) : null}

          {personalDataLoading && user ? (
            <Text
              accessibilityLiveRegion="polite"
              style={{ color: colors.secondary }}
            >
              Carregando suas listas...
            </Text>
          ) : null}

          {personalDataError ? (
            <Text
              accessibilityRole="alert"
              style={[
                appStyles.emptyState,
                { color: colors.text },
              ]}
            >
              {personalDataError}
            </Text>
          ) : null}

          {error ? (
            <Text
              accessibilityRole="alert"
              style={[
                appStyles.emptyState,
                { color: colors.text },
              ]}
            >
              {error}
            </Text>
          ) : null}

          {recipesInList.map((recipe) => (
            <View
              key={recipe.id}
              style={[
                appStyles.smallCard,
                {
                  width: '100%',
                  marginBottom: 16,
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderWidth: theme.highContrast ? 2 : 1,
                },
              ]}
            >
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Abrir receita ${recipe.title}`}
                accessibilityHint="Abre os detalhes desta receita"
                onPress={() =>
                  router.push({
                    pathname: '/recipe/[id]',
                    params: { id: recipe.id },
                  })
                }
              >
                <View style={appStyles.smallImage}>
                  {recipe.imageUrl ? (
                    <RecipeImage
                      uri={getRecipeMediaUrl(recipe.imageUrl)}
                      style={appStyles.smallPhoto}
                      description={`Imagem da receita: ${recipe.title}`}
                    />
                  ) : (
                    <AppIcon
                      name="chef-hat"
                      size={30}
                      color={colors.secondary}
                    />
                  )}
                </View>

                <Text
                  style={[
                    appStyles.smallTitle,
                    { color: colors.text },
                  ]}
                >
                  {recipe.title}
                </Text>

                <Text
                  style={[
                    appStyles.featureMeta,
                    { color: colors.secondary },
                  ]}
                >
                  {recipe.prepTimeMinutes} min · {recipe.difficulty}
                </Text>
              </Pressable>

              {user ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Remover ${recipe.title} desta lista`}
                  accessibilityHint="Remove esta receita da lista atual"
                  accessibilityState={{
                    disabled: removingRecipeId !== null,
                    busy: removingRecipeId === recipe.id,
                  }}
                  disabled={removingRecipeId !== null}
                  style={{
                    minHeight: 48,
                    justifyContent: 'center',
                    opacity: removingRecipeId !== null ? 0.5 : 1,
                  }}
                  onPress={() => void handleRemoveRecipe(recipe.id)}
                >
                  <Text
                    style={[
                      appStyles.seeAll,
                      {
                        color: colors.primary,
                        fontWeight: '700',
                      },
                    ]}
                  >
                    {removingRecipeId === recipe.id
                      ? 'REMOVENDO...'
                      : 'REMOVER DA LISTA'}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          ))}

          {user &&
            list &&
            !personalDataLoading &&
            recipes.length > 0 &&
            recipesInList.length === 0 &&
            !error ? (
              <Text
                style={[
                  appStyles.emptyState,
                  { color: colors.secondary },
                ]}
              >
                Esta lista ainda não tem receitas.
              </Text>
            ) : null}

          {user &&
            list &&
            !personalDataLoading &&
            recipes.length === 0 &&
            !error ? (
              <Text
                style={[
                  appStyles.emptyState,
                  { color: colors.secondary },
                ]}
              >
                Não há receitas disponíveis para exibir.
              </Text>
            ) : null}
        </ScrollView>
      </SafeAreaView>

      <AppBottomNav />
    </View>
  );
}
