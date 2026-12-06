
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
import { dietaryTags } from '@/constants/diet-tags';
import { useTheme } from '@/hooks/use-theme';
import {
  getRecipeMediaUrl,
  searchRecipes,
  type RecipeSummary,
} from '@/services/auth-api';
import { appStyles } from '@/styles/app.styles';

export default function SearchScreen() {
  const theme = useTheme();

  const {
    user,
    personalDataLoading,
    personalDataError,
    preferredTags,
  } = useAppState();

  const [ingredient, setIngredient] = useState('');
  const [tagQuery, setTagQuery] = useState('');
  const [time, setTime] = useState('');
  const [difficulty, setDifficulty] = useState('Qualquer');
  const [diet, setDiet] = useState('');
  const [openFilter, setOpenFilter] = useState<'difficulty' | null>(null);

  const [searchResult, setSearchResult] = useState<{
    key: string;
    recipes: RecipeSummary[];
    error: string;
  } | null>(null);

  const difficultyOptions = ['Qualquer', 'Fácil', 'Médio', 'Difícil'];

  const queryKey = JSON.stringify([
    ingredient,
    time,
    difficulty,
    diet,
    tagQuery,
    user?.id ?? null,
    preferredTags,
  ]);

  const preferencesUnavailable = Boolean(
    user && (personalDataLoading || personalDataError),
  );

  const currentSearchResult =
    searchResult?.key === queryKey ? searchResult : null;

  const filteredRecipes = preferencesUnavailable
    ? []
    : currentSearchResult?.recipes ?? [];

  const error = user && personalDataError
    ? personalDataError
    : currentSearchResult?.error ?? '';

  const loading =
    Boolean(user && personalDataLoading) ||
    (!(user && personalDataError) && !currentSearchResult);

  useEffect(() => {
    if (user && (personalDataLoading || personalDataError)) return;

    let active = true;

    searchRecipes({
      query: ingredient,
      maxTime: Number(time) || undefined,
      difficulty,
      diet,
      tagQuery,
      excludeHidden: Boolean(user),
      includePreferredTags: user ? preferredTags : [],
    })
      .then((items) => {
        if (active) {
          setSearchResult({
            key: queryKey,
            recipes: items,
            error: '',
          });
        }
      })
      .catch((loadError: unknown) => {
        if (active) {
          setSearchResult({
            key: queryKey,
            recipes: [],
            error:
              loadError instanceof Error
                ? loadError.message
                : 'Não foi possível buscar receitas.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [
    diet,
    difficulty,
    ingredient,
    personalDataError,
    personalDataLoading,
    preferredTags,
    queryKey,
    tagQuery,
    time,
    user,
  ]);

  const fieldStyle = {
    backgroundColor: theme.backgroundElement,
    borderColor: theme.border,
    borderWidth: theme.highContrast ? 2 : 1,
  };

  return (
    <View
      style={[
        appStyles.screen,
        { backgroundColor: theme.background },
      ]}
    >
      <SafeAreaView style={appStyles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={appStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text
            style={[
              appStyles.userName,
              { color: theme.text },
            ]}
          >
            Buscar receitas
          </Text>

          {user && preferredTags.length > 0 ? (
            <Text
              style={[
                appStyles.filterLabel,
                { color: theme.textSecondary },
              ]}
            >
              Aplicando preferências do perfil e ingredientes restritos à busca.
            </Text>
          ) : null}

          {user && preferredTags.length === 0 ? (
            <Text
              style={[
                appStyles.filterLabel,
                { color: theme.textSecondary },
              ]}
            >
              As receitas com ingredientes restritos no seu perfil serão ocultadas.
            </Text>
          ) : null}

          <View
            style={[
              appStyles.searchBar,
              fieldStyle,
            ]}
          >
            <AppIcon
              name="search"
              size={21}
              color={theme.textSecondary}
            />

            <TextInput
              value={ingredient}
              onChangeText={setIngredient}
              placeholder="Nome, ingrediente ou tag..."
              placeholderTextColor={theme.textSecondary}
              accessibilityLabel="Buscar por nome, ingrediente ou tag"
              style={[
                appStyles.searchInput,
                { color: theme.text },
              ]}
            />
          </View>

          <Text
            style={[
              appStyles.filterLabel,
              { color: theme.textSecondary },
            ]}
          >
            TEMPO DE PREPARO
          </Text>

          <TextInput
            value={time}
            onChangeText={(value) =>
              setTime(value.replace(/[^0-9]/g, ''))
            }
            keyboardType="numeric"
            placeholder="Digite o tempo máximo em minutos"
            placeholderTextColor={theme.textSecondary}
            accessibilityLabel="Tempo máximo de preparo em minutos"
            style={[
              appStyles.filterInput,
              fieldStyle,
              { color: theme.text },
            ]}
          />

          <Text
            style={[
              appStyles.filterLabel,
              { color: theme.textSecondary },
            ]}
          >
            DIFICULDADE
          </Text>

          <View style={appStyles.dropdownWrapper}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{
                expanded: openFilter === 'difficulty',
              }}
              style={[
                appStyles.filterButton,
                fieldStyle,
              ]}
              onPress={() =>
                setOpenFilter(
                  openFilter === 'difficulty' ? null : 'difficulty',
                )
              }
            >
              <Text
                style={[
                  appStyles.filterText,
                  { color: theme.text },
                ]}
              >
                {difficulty}
              </Text>

              <View style={appStyles.dropdownArrow}>
                <AppIcon
                  name="chevron-down"
                  size={18}
                  color={theme.textSecondary}
                />
              </View>
            </Pressable>

            {openFilter === 'difficulty' && (
              <DropdownOptions
                options={difficultyOptions}
                onSelect={(value) => {
                  setDifficulty(value);
                  setOpenFilter(null);
                }}
              />
            )}
          </View>

          <Text
            style={[
              appStyles.filterLabel,
              { color: theme.textSecondary },
            ]}
          >
            TIPO DE DIETA
          </Text>

          <View style={appStyles.tagChoices}>
            {dietaryTags.map((option) => {
              const selected = diet === option;

              return (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() =>
                    setDiet(selected ? '' : option)
                  }
                  style={[
                    appStyles.tagChoice,
                    {
                      backgroundColor: theme.backgroundElement,
                      borderColor: theme.border,
                    },
                    selected && {
                      backgroundColor: theme.primary,
                      borderColor: theme.primary,
                    },
                  ]}
                >
                  <Text
                    style={[
                      appStyles.tagChoiceText,
                      { color: theme.text },
                      selected && {
                        color: theme.buttonText,
                        fontWeight: '700',
                      },
                    ]}
                  >
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text
            style={[
              appStyles.filterLabel,
              { color: theme.textSecondary },
            ]}
          >
            OUTRAS TAGS
          </Text>

          <TextInput
            value={tagQuery}
            onChangeText={setTagQuery}
            placeholder="Digite uma tag (ex.: Sem glúten)"
            placeholderTextColor={theme.textSecondary}
            style={[
              appStyles.filterInput,
              fieldStyle,
              { color: theme.text },
            ]}
            autoCapitalize="none"
            returnKeyType="search"
            accessibilityLabel="Filtrar por outras tags"
          />

          <View style={appStyles.sectionHeader}>
            <Text
              style={[
                appStyles.sectionTitle,
                { color: theme.text },
              ]}
            >
              {`${filteredRecipes.length} receitas`}
            </Text>
          </View>

          {loading ? (
            <Text
              style={[
                appStyles.emptyState,
                { color: theme.textSecondary },
              ]}
            >
              Aplicando filtros e carregando receitas...
            </Text>
          ) : null}

          {error ? (
            <Text
              accessibilityRole="alert"
              style={[
                appStyles.emptyState,
                { color: theme.textSecondary },
              ]}
            >
              {error}
            </Text>
          ) : null}

          {filteredRecipes.map((recipe) => (
            <Pressable
              key={recipe.id}
              accessibilityRole="button"
              style={[
                appStyles.smallCard,
                {
                  width: '100%',
                  marginBottom: 16,
                  backgroundColor: theme.backgroundElement,
                  borderColor: theme.border,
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
              <View
                style={[
                  appStyles.smallImage,
                  { backgroundColor: theme.backgroundSelected },
                ]}
              >
                {recipe.imageUrl ? (
                  <RecipeImage
                    uri={getRecipeMediaUrl(recipe.imageUrl)}
                    style={appStyles.smallPhoto}
                  />
                ) : (
                  <AppIcon
                    name="chef-hat"
                    size={30}
                    color={theme.textSecondary}
                  />
                )}
              </View>

              <Text
                style={[
                  appStyles.smallTitle,
                  { color: theme.text },
                ]}
              >
                {recipe.title}
              </Text>

              <Text
                style={[
                  appStyles.featureMeta,
                  { color: theme.textSecondary },
                ]}
              >
                {recipe.prepTimeMinutes} min • Dificuldade {recipe.difficulty}
              </Text>

              {recipe.tags.length ? (
                <Text
                  style={[
                    appStyles.recipeTags,
                    { color: theme.primary },
                  ]}
                >
                  {recipe.tags.join(' · ')}
                </Text>
              ) : null}
            </Pressable>
          ))}

          {!loading && !error && filteredRecipes.length === 0 ? (
            <Text
              style={[
                appStyles.emptyState,
                { color: theme.textSecondary },
              ]}
            >
              Nenhuma receita encontrada com esses filtros.
            </Text>
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <AppBottomNav />
    </View>
  );
}

function DropdownOptions({
  options,
  onSelect,
}: {
  options: string[];
  onSelect: (value: string) => void;
}) {
  const theme = useTheme();

  return (
    <View
      style={[
        appStyles.dropdownOptions,
        {
          backgroundColor: theme.backgroundElement,
          borderColor: theme.border,
          borderWidth: theme.highContrast ? 2 : 1,
        },
      ]}
    >
      {options.map((option) => (
        <Pressable
          key={option}
          accessibilityRole="button"
          onPress={() => onSelect(option)}
          style={[
            appStyles.dropdownOption,
            { borderBottomColor: theme.border },
          ]}
        >
          <Text
            style={[
              appStyles.filterText,
              { color: theme.text },
            ]}
          >
            {option}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
