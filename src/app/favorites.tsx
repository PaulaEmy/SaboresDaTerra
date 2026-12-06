
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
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
  listRecipes,
  type RecipeSummary,
} from '@/services/auth-api';

import { appStyles } from '@/styles/app.styles';

export default function FavoritesScreen() {
  const theme = useTheme();

  const {
    user,
    savedRecipeIds,
    savedLists,
    createList,
    personalDataError,
    personalDataLoading,
  } = useAppState();

  const [tab, setTab] = useState<'lists' | 'recipes'>('lists');
  const [newList, setNewList] = useState('');
  const [recipes, setRecipes] = useState<RecipeSummary[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;

    let active = true;

    listRecipes()
      .then((items) => {
        if (active) setRecipes(items);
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

  const savedRecipes = recipes.filter((recipe) =>
    savedRecipeIds.includes(recipe.id),
  );

  async function handleCreateList() {
    if (!newList.trim()) return;

    try {
      await createList(newList.trim());
      setNewList('');
      setError('');
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : 'Não foi possível criar a lista.',
      );
    }
  }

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
          accessible={false}
        >
          <Text
            accessibilityRole="header"
            style={[
              appStyles.userName,
              { color: colors.text },
            ]}
          >
            Lista de favoritos
          </Text>

          {user ? (
            <View
              style={[
                appStyles.favoriteTabs,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderWidth: theme.highContrast ? 2 : 1,
                },
              ]}
              accessibilityRole="tablist"
            >
              <Pressable
                accessibilityRole="tab"
                accessibilityLabel="Minhas listas"
                accessibilityState={{ selected: tab === 'lists' }}
                onPress={() => setTab('lists')}
                style={[
                  appStyles.favoriteTab,
                  tab === 'lists' && appStyles.favoriteTabActive,
                  {
                    backgroundColor:
                      tab === 'lists'
                        ? colors.selected
                        : 'transparent',
                  },
                ]}
              >
                <Text
                  style={[
                    appStyles.favoriteTabText,
                    {
                      color: colors.text,
                      fontWeight: tab === 'lists' ? '700' : '400',
                    },
                  ]}
                >
                  Minhas Listas
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="tab"
                accessibilityLabel="Receitas salvas"
                accessibilityState={{ selected: tab === 'recipes' }}
                onPress={() => setTab('recipes')}
                style={[
                  appStyles.favoriteTab,
                  tab === 'recipes' && appStyles.favoriteTabActive,
                  {
                    backgroundColor:
                      tab === 'recipes'
                        ? colors.selected
                        : 'transparent',
                  },
                ]}
              >
                <Text
                  style={[
                    appStyles.favoriteTabText,
                    {
                      color: colors.text,
                      fontWeight: tab === 'recipes' ? '700' : '400',
                    },
                  ]}
                >
                  Receitas
                </Text>
              </Pressable>
            </View>
          ) : (
            <View
              style={[
                appStyles.visitorCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderWidth: theme.highContrast ? 2 : 1,
                },
              ]}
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
                  Seus favoritos ficam aqui
                </Text>

                <Text
                  style={[
                    appStyles.visitorDescription,
                    { color: colors.secondary },
                  ]}
                >
                  Entre ou crie uma conta para salvar receitas e montar
                  suas listas.
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Entrar na sua conta"
                accessibilityHint="Abre a tela de login"
                style={[
                  appStyles.visitorAction,
                  { backgroundColor: colors.primary },
                ]}
                onPress={() => router.push('/login')}
              >
                <AppIcon
                  name="arrow-right"
                  size={18}
                  color={colors.buttonText}
                />
              </Pressable>
            </View>
          )}

          {user ? (
            <>
              {tab === 'lists' ? (
                <View
                  style={[
                    appStyles.listCreateRow,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                      borderWidth: theme.highContrast ? 2 : 1,
                    },
                  ]}
                >
                  <TextInput
                    value={newList}
                    onChangeText={setNewList}
                    placeholder="Nova pasta..."
                    placeholderTextColor={colors.secondary}
                    accessibilityLabel="Nome da nova lista"
                    accessibilityHint="Digite o nome da lista de receitas que deseja criar"
                    underlineColorAndroid="transparent"
                    selectionColor={colors.primary}
                    style={[
                      appStyles.listInput,
                      {
                        color: colors.text,
                        backgroundColor: 'transparent',
                        borderWidth: 0,
                        borderColor: 'transparent',
                      },
                    ]}
                  />

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Criar lista"
                    accessibilityHint="Cria uma nova lista de receitas"
                    disabled={!newList.trim()}
                    style={[
                      appStyles.listCreateButton,
                      {
                        backgroundColor: colors.primary,
                        opacity: newList.trim() ? 1 : 0.5,
                        minWidth: 48,
                        minHeight: 48,
                      },
                    ]}
                    onPress={() => void handleCreateList()}
                  >
                    <AppIcon
                      name="plus"
                      size={20}
                      color={colors.buttonText}
                    />
                  </Pressable>
                </View>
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

              <View style={appStyles.sectionHeader}>
                <Text
                  accessibilityRole="header"
                  style={[
                    appStyles.sectionTitle,
                    { color: colors.text },
                  ]}
                >
                  {tab === 'lists'
                    ? 'Pastas de receitas'
                    : 'Receitas salvas'}
                </Text>
              </View>

              {tab === 'lists' && personalDataLoading ? (
                <Text
                  accessibilityRole="text"
                  accessibilityLiveRegion="polite"
                  style={{ color: colors.secondary }}
                >
                  Carregando suas listas...
                </Text>
              ) : null}

              {tab === 'lists' &&
                !personalDataLoading &&
                savedLists.map((list) => (
                  <Pressable
                    key={list.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${list.name}, ${list.recipeIds.length} receitas`}
                    accessibilityHint="Abre esta lista de receitas"
                    style={[
                      appStyles.folderRow,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                        borderWidth: theme.highContrast ? 2 : 1,
                        minHeight: 60,
                      },
                    ]}
                    onPress={() =>
                      router.push({
                        pathname: '/favorites/[listId]',
                        params: { listId: list.id },
                      })
                    }
                  >
                    <Text
                      style={[
                        appStyles.folderName,
                        { color: colors.text },
                      ]}
                    >
                      {list.name}
                    </Text>

                    <Text
                      style={[
                        appStyles.folderCount,
                        { color: colors.secondary },
                      ]}
                    >
                      {list.recipeIds.length} RECEITAS
                    </Text>
                  </Pressable>
                ))}

              {tab === 'lists' &&
                !personalDataLoading &&
                savedLists.length === 0 &&
                !personalDataError ? (
                  <Text
                    style={[
                      appStyles.emptyState,
                      { color: colors.secondary },
                    ]}
                  >
                    Você ainda não criou nenhuma lista.
                  </Text>
                ) : null}

              {tab === 'recipes' &&
                savedRecipes.map((recipe) => (
                  <Pressable
                    key={recipe.id}
                    accessibilityRole="button"
                    accessibilityLabel={`Receita ${recipe.title}`}
                    accessibilityHint="Abre os detalhes da receita"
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

                    <View style={appStyles.ratingRow}>
                      {recipe.averageRating !== null ? (
                        <AppIcon
                          name="star"
                          size={14}
                          color="#DCA52A"
                        />
                      ) : null}

                      <Text
                        style={[
                          appStyles.rating,
                          { color: colors.secondary },
                        ]}
                      >
                        {recipe.averageRating?.toFixed(1) ??
                          'Sem avaliações'}
                      </Text>
                    </View>
                  </Pressable>
                ))}

              {tab === 'recipes' &&
                savedRecipes.length === 0 &&
                !personalDataLoading ? (
                  <Text
                    style={[
                      appStyles.emptyState,
                      { color: colors.secondary },
                    ]}
                  >
                    Você ainda não salvou nenhuma receita.
                  </Text>
                ) : null}
            </>
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <AppBottomNav />
    </View>
  );
}
