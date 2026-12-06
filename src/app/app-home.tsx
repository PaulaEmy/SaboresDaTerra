
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { RecipeImage } from '@/components/recipe-image';
import { useAppState } from '@/components/app-state';

import { useTheme } from '@/hooks/use-theme';

import {
  getRecipeMediaUrl,
  getRecommendations,
  searchRecipes,
  type RecipeSummary,
  type RecommendedRecipe,
} from '@/services/auth-api';

import {
  appStyles,
  createHomeThemeStyles,
} from '@/styles/app.styles';

export default function AppHomeScreen() {
  const theme = useTheme();
  const homeThemeStyles = createHomeThemeStyles(theme);

  const {
    user,
    hiddenIngredients,
    preferredTags,
    personalDataError,
    personalDataLoading,
  } = useAppState();

  const { width } = useWindowDimensions();

  const [recipes, setRecipes] = useState<RecipeSummary[]>([]);
  const [recommendedRecipes, setRecommendedRecipes] = useState<RecommendedRecipe[]>([]);
  const [recommendedForUser, setRecommendedForUser] = useState<string | null>(null);
  const [recommendationError, setRecommendationError] = useState('');
  const [loadError, setLoadError] = useState('');

  const allRecipesList = useRef<ScrollViewInstance>(null);

  const [allRecipesListWidth, setAllRecipesListWidth] = useState(0);
  const [allRecipesContentWidth, setAllRecipesContentWidth] = useState(0);
  const [allRecipesOffset, setAllRecipesOffset] = useState(0);

  useEffect(() => {
    if (personalDataLoading || personalDataError) return;

    let active = true;

    searchRecipes({ excludeHidden: true })
      .then((items) => {
        if (active) setRecipes(items);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : 'Não foi possível carregar receitas.',
          );
        }
      });

    return () => {
      active = false;
    };
  }, [hiddenIngredients, personalDataError, personalDataLoading]);

  useEffect(() => {
    if (!user || personalDataLoading || personalDataError) return;

    let active = true;

    getRecommendations()
      .then((items) => {
        if (active) {
          setRecommendedRecipes(items);
          setRecommendedForUser(user.id);
          setRecommendationError('');
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setRecommendationError(
            error instanceof Error
              ? error.message
              : 'Não foi possível carregar recomendações.',
          );
        }
      });

    return () => {
      active = false;
    };
  }, [
    hiddenIngredients,
    personalDataError,
    personalDataLoading,
    preferredTags,
    user,
  ]);

  const hasCurrentRecommendations = Boolean(
    user && recommendedForUser === user.id,
  );

  const visibleRecipes = personalDataError ? [] : recipes;
  const seasonalRecipes = visibleRecipes.slice(0, 5);

  const canScrollAllRecipesBack = allRecipesOffset > 0;

  const canScrollAllRecipesForward =
    allRecipesOffset + allRecipesListWidth <
    allRecipesContentWidth - 1;

  function scrollAllRecipes(direction: -1 | 1) {
    const nextOffset = Math.max(
      0,
      Math.min(
        allRecipesOffset +
          direction * Math.max(allRecipesListWidth * 0.8, 240),
        allRecipesContentWidth - allRecipesListWidth,
      ),
    );

    allRecipesList.current?.scrollTo({
      x: nextOffset,
      animated: true,
    });
  }

  function updateAllRecipesOffset(
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) {
    setAllRecipesOffset(event.nativeEvent.contentOffset.x);
  }

  return (
    <View
      style={[
        appStyles.screen,
        homeThemeStyles.screen,
      ]}
    >
      <SafeAreaView
        style={appStyles.safeArea}
        edges={['top']}
      >
        <ScrollView
          contentContainerStyle={appStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Cabeçalho */}
          <Animated.View
            entering={FadeInDown.duration(420).delay(40)}
            style={[
              appStyles.hero,
              homeThemeStyles.hero,
            ]}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Abrir perfil"
              style={[
                appStyles.profileButton,
                homeThemeStyles.profileButton,
              ]}
              onPress={() => router.push('/profile')}
            >
              {user ? (
                <Text style={appStyles.avatarText}>
                  {user.name.trim().charAt(0).toUpperCase()}
                </Text>
              ) : (
                <AppIcon
                  name="user"
                  size={23}
                  color="#FCFAF5"
                />
              )}
            </Pressable>

            <Text
              style={[
                appStyles.brandLabel,
                homeThemeStyles.brandLabel,
              ]}
            >
              SABORES DA TERRA
            </Text>

            <Text
              style={[
                appStyles.greeting,
                homeThemeStyles.greeting,
              ]}
            >
              Bem-vindo(a),
            </Text>

            <Text
              style={[
                appStyles.userName,
                homeThemeStyles.userName,
              ]}
            >
              {user?.name ?? 'Visitante'}
            </Text>

            <Text
              style={[
                appStyles.heroSubtitle,
                homeThemeStyles.heroSubtitle,
              ]}
            >
              Inspiração gostosa para o seu dia.
            </Text>
          </Animated.View>

          {/* Pesquisa */}
          <Animated.View
            entering={FadeInDown.duration(420).delay(100)}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Pesquisar receitas"
              style={[
                appStyles.searchBar,
                homeThemeStyles.searchBar,
              ]}
              onPress={() => router.push('/search')}
            >
              <AppIcon
                name="search"
                size={21}
                color={theme.textSecondary}
              />

              <Text
                style={[
                  appStyles.searchPlaceholder,
                  homeThemeStyles.searchPlaceholder,
                ]}
              >
                Pesquisar receitas...
              </Text>

              <AppIcon
                name="chevron-right"
                size={20}
                color={theme.primary}
              />
            </Pressable>
          </Animated.View>

          {/* Lista de compras */}
          <Animated.View
            entering={FadeInDown.duration(420).delay(160)}
          >
            <Pressable
              accessibilityRole="button"
              style={[
                appStyles.shoppingButton,
                homeThemeStyles.shoppingButton,
              ]}
              onPress={() => router.push('/shopping-list')}
            >
              <View
                style={[
                  appStyles.shoppingIconWrap,
                  homeThemeStyles.shoppingIconWrap,
                ]}
              >
                <AppIcon
                  name="shopping-basket"
                  size={21}
                  color={theme.buttonText}
                />
              </View>

              <View style={appStyles.shoppingCopy}>
                <Text
                  style={[
                    appStyles.shoppingLabel,
                    homeThemeStyles.shoppingLabel,
                  ]}
                >
                  Lista de compras
                </Text>

                <Text
                  style={[
                    appStyles.shoppingCaption,
                    homeThemeStyles.shoppingCaption,
                  ]}
                >
                  {user
                    ? 'Organize seus ingredientes'
                    : 'Entre para montar sua lista'}
                </Text>
              </View>

              <AppIcon
                name="chevron-right"
                size={20}
                color={theme.primary}
              />
            </Pressable>
          </Animated.View>

          {/* Recomendações */}
          <Animated.View
            entering={FadeInDown.duration(420).delay(220)}
            style={appStyles.sectionHeader}
          >
            <Text
              style={[
                appStyles.sectionTitle,
                homeThemeStyles.sectionTitle,
              ]}
            >
              {user
                ? 'Recomendadas para você'
                : 'Inspiração para hoje'}
            </Text>
          </Animated.View>

          {!user ? (
            <View
              style={[
                appStyles.visitorCard,
                homeThemeStyles.visitorCard,
              ]}
            >
              <View
                style={[
                  appStyles.visitorIcon,
                  homeThemeStyles.visitorIcon,
                ]}
              >
                <AppIcon
                  name="chef-hat"
                  size={21}
                  color={theme.primary}
                />
              </View>

              <View style={appStyles.visitorCopy}>
                <Text
                  style={[
                    appStyles.visitorTitle,
                    homeThemeStyles.visitorTitle,
                  ]}
                >
                  Explore sem criar uma conta
                </Text>

                <Text
                  style={[
                    appStyles.visitorDescription,
                    homeThemeStyles.visitorDescription,
                  ]}
                >
                  Receitas e busca estão liberadas. Crie uma conta quando
                  quiser salvar, comentar ou publicar.
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Criar uma conta"
                style={[
                  appStyles.visitorAction,
                  homeThemeStyles.visitorAction,
                ]}
                onPress={() => router.push('/signup')}
              >
                <AppIcon
                  name="arrow-right"
                  size={18}
                  color={theme.buttonText}
                />
              </Pressable>
            </View>
          ) : null}

          {user && preferredTags.length === 0 ? (
            <Text
              style={[
                appStyles.emptyState,
                homeThemeStyles.emptyState,
              ]}
            >
              Escolha suas preferências no perfil para personalizar as
              recomendações.
            </Text>
          ) : null}

          {recommendationError ? (
            <Text
              accessibilityRole="alert"
              style={[
                appStyles.emptyState,
                homeThemeStyles.emptyState,
              ]}
            >
              {recommendationError}
            </Text>
          ) : null}

          {user &&
          preferredTags.length > 0 &&
          hasCurrentRecommendations &&
          !recommendationError &&
          recommendedRecipes.length === 0 ? (
            <Text
              style={[
                appStyles.emptyState,
                homeThemeStyles.emptyState,
              ]}
            >
              Ainda não há receitas compatíveis com suas preferências e
              restrições.
            </Text>
          ) : null}

          {/* Cards recomendados */}
          {hasCurrentRecommendations &&
          recommendedRecipes.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={appStyles.horizontalList}
            >
              {recommendedRecipes.map((recipe) => (
                <Animated.View
                  key={recipe.id}
                  entering={FadeInDown.duration(360).delay(50)}
                >
                  <Pressable
                    style={({ pressed }) => [
                      appStyles.smallCard,
                      homeThemeStyles.smallCard,
                      pressed && appStyles.cardPressed,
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
                        homeThemeStyles.smallImage,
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
                          size={34}
                          color={theme.textSecondary}
                        />
                      )}
                    </View>

                    <Text
                      style={[
                        appStyles.smallTitle,
                        homeThemeStyles.smallTitle,
                      ]}
                    >
                      {recipe.title}
                    </Text>

                    <Text
                      style={[
                        appStyles.featureMeta,
                        homeThemeStyles.featureMeta,
                      ]}
                    >
                      {recipe.reason}
                    </Text>
                  </Pressable>
                </Animated.View>
              ))}
            </ScrollView>
          ) : null}

          {/* Receitas da estação */}
          <Animated.View
            entering={FadeInDown.duration(420).delay(280)}
            style={appStyles.sectionHeader}
          >
            <Text
              style={[
                appStyles.sectionTitle,
                homeThemeStyles.sectionTitle,
              ]}
            >
              Receitas da Estação
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/search')}
            >
              <Text
                style={[
                  appStyles.seeAll,
                  homeThemeStyles.seeAll,
                ]}
              >
                VER TODAS
              </Text>
            </Pressable>
          </Animated.View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={appStyles.horizontalList}
          >
            {seasonalRecipes.map((recipe) => (
              <Animated.View
                key={recipe.id}
                entering={FadeInDown.duration(400).delay(60)}
              >
                <Pressable
                  style={({ pressed }) => [
                    appStyles.featureCard,
                    { width: Math.min(width - 48, 410) },
                    pressed && appStyles.cardPressed,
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
                      appStyles.featureImage,
                      homeThemeStyles.featureImage,
                    ]}
                  >
                    {recipe.imageUrl ? (
                      <RecipeImage
                        uri={getRecipeMediaUrl(recipe.imageUrl)}
                        style={appStyles.featurePhoto}
                        iconSize={42}
                      />
                    ) : (
                      <AppIcon
                        name="chef-hat"
                        size={42}
                        color={theme.textSecondary}
                      />
                    )}

                    <View
                      style={[
                        appStyles.seasonBadge,
                        homeThemeStyles.seasonBadge,
                      ]}
                    >
                      <Text
                        style={[
                          appStyles.seasonText,
                          homeThemeStyles.seasonText,
                        ]}
                      >
                        DA ESTAÇÃO
                      </Text>
                    </View>

                    <View style={appStyles.featureOverlay}>
                      <Text style={appStyles.featureTitle}>
                        {recipe.title}
                      </Text>

                      <Text style={appStyles.featureOverlayMeta}>
                        {recipe.prepTimeMinutes} min • Dificuldade{' '}
                        {recipe.difficulty}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              </Animated.View>
            ))}
          </ScrollView>

          {/* Mensagens de carregamento e erro */}
          {personalDataError || loadError ? (
            <Text
              style={[
                appStyles.emptyState,
                homeThemeStyles.emptyState,
              ]}
            >
              {personalDataError || loadError}
            </Text>
          ) : null}

          {!personalDataError &&
          !loadError &&
          visibleRecipes.length === 0 ? (
            <Text
              style={[
                appStyles.emptyState,
                homeThemeStyles.emptyState,
              ]}
            >
              Ainda não há receitas publicadas.
            </Text>
          ) : null}

          {/* Todas as receitas */}
          {visibleRecipes.length > 0 ? (
            <>
              <Animated.View
                entering={FadeInDown.duration(420).delay(340)}
                style={appStyles.sectionHeader}
              >
                <Text
                  style={[
                    appStyles.sectionTitle,
                    homeThemeStyles.sectionTitle,
                  ]}
                >
                  Todas as receitas
                </Text>

                <View style={appStyles.carouselActions}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Ver receitas anteriores"
                    disabled={!canScrollAllRecipesBack}
                    onPress={() => scrollAllRecipes(-1)}
                    style={[
                      appStyles.carouselArrow,
                      homeThemeStyles.carouselArrow,
                      !canScrollAllRecipesBack && [
                        appStyles.carouselArrowDisabled,
                        homeThemeStyles.carouselArrowDisabled,
                      ],
                    ]}
                  >
                    <AppIcon
                      name="chevron-left"
                      size={19}
                      color={theme.buttonText}
                    />
                  </Pressable>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Ver mais receitas"
                    disabled={!canScrollAllRecipesForward}
                    onPress={() => scrollAllRecipes(1)}
                    style={[
                      appStyles.carouselArrow,
                      homeThemeStyles.carouselArrow,
                      !canScrollAllRecipesForward && [
                        appStyles.carouselArrowDisabled,
                        homeThemeStyles.carouselArrowDisabled,
                      ],
                    ]}
                  >
                    <AppIcon
                      name="chevron-right"
                      size={19}
                      color={theme.buttonText}
                    />
                  </Pressable>
                </View>
              </Animated.View>

              <ScrollView
                ref={allRecipesList}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={appStyles.horizontalList}
                onLayout={(event) =>
                  setAllRecipesListWidth(event.nativeEvent.layout.width)
                }
                onContentSizeChange={(contentWidth) =>
                  setAllRecipesContentWidth(contentWidth)
                }
                onScroll={updateAllRecipesOffset}
                scrollEventThrottle={16}
              >
                {visibleRecipes.map((recipe) => (
                  <Animated.View
                    key={recipe.id}
                    entering={FadeInDown.duration(360).delay(50)}
                  >
                    <Pressable
                      style={({ pressed }) => [
                        appStyles.smallCard,
                        homeThemeStyles.smallCard,
                        pressed && appStyles.cardPressed,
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
                          homeThemeStyles.smallImage,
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
                          homeThemeStyles.smallTitle,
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
                            homeThemeStyles.rating,
                          ]}
                        >
                          {recipe.averageRating?.toFixed(1) ??
                            'Sem avaliações'}
                        </Text>
                      </View>
                    </Pressable>
                  </Animated.View>
                ))}
              </ScrollView>
            </>
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <AppBottomNav />
    </View>
  );
}
