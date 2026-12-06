import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { useTheme } from '@/hooks/use-theme';
import {
  getAuthenticatedMediaSource,
  getKitchenState,
  getRecipe,
  type Recipe,
  type TestedRecipe,
} from '@/services/auth-api';
import { appStyles } from '@/styles/app.styles';

type KitchenTestedRecipe = Recipe & {
  test: TestedRecipe;
  photoSource?: { uri: string; headers: Record<string, string> };
};

export default function KitchenScreen() {
  const { user } = useAppState();
  const colors = useTheme();
  const borderWidth = colors.highContrast ? 2 : 1;

  const themedCard = {
    backgroundColor: colors.backgroundElement,
    borderColor: colors.border,
    borderWidth,
  };

  const themedText = { color: colors.text };
  const themedSecondaryText = { color: colors.textSecondary };

  const [wishlist, setWishlist] = useState<Recipe[]>([]);
  const [tested, setTested] = useState<KitchenTestedRecipe[]>([]);
  const [privateNotes, setPrivateNotes] = useState<
    { recipeId: string; note: string }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    let active = true;

    setLoading(true);

    getKitchenState()
      .then(async (state) => {
        const [wishlistRecipes, testedRecipes] = await Promise.all([
          Promise.all(
            state.wishlistRecipeIds.map((recipeId) =>
              getRecipe(recipeId, user.id).catch(() => null),
            ),
          ),
          Promise.all(
            state.testedRecipes.map(
              async (test): Promise<KitchenTestedRecipe | null> => {
                const [recipe, photoSource] = await Promise.all([
                  getRecipe(test.recipeId, user.id).catch(() => null),
                  test.photoUrl
                    ? getAuthenticatedMediaSource(test.photoUrl).catch(
                        () => null,
                      )
                    : Promise.resolve(null),
                ]);

                return recipe
                  ? { ...recipe, test, photoSource: photoSource ?? undefined }
                  : null;
              },
            ),
          ),
        ]);

        if (!active) return;

        setWishlist(
          wishlistRecipes.filter(
            (recipe): recipe is Recipe => Boolean(recipe),
          ),
        );

        setTested(
          testedRecipes.filter(
            (recipe): recipe is KitchenTestedRecipe => recipe !== null,
          ),
        );

        setPrivateNotes(state.privateNotes);
        setError('');
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Não foi possível carregar sua cozinha.',
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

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
          <Text style={[appStyles.kitchenEyebrow, themedSecondaryText]}>
            SEU CADERNO CULINÁRIO
          </Text>

          <Text style={[appStyles.kitchenTitle, themedText]}>
            Minha cozinha
          </Text>

          <Text style={[appStyles.kitchenDescription, themedSecondaryText]}>
            Um espaço para guardar descobertas, testes e pequenas adaptações.
          </Text>

          {!user ? (
            <>
              <View
                style={[
                  appStyles.kitchenGuestHero,
                  themedCard,
                ]}
              >
                <View
                  style={[
                    appStyles.kitchenGuestIcon,
                    {
                      backgroundColor: colors.primary,
                      borderColor: colors.border,
                      borderWidth,
                    },
                  ]}
                >
                  <AppIcon
                    name="chef-hat"
                    size={26}
                    color={colors.buttonText}
                  />
                </View>

                <Text style={[appStyles.kitchenGuestTitle, themedText]}>
                  Sua cozinha começa com uma ideia.
                </Text>

                <Text style={[appStyles.kitchenGuestText, themedSecondaryText]}>
                  Crie sua conta para guardar receitas que quer experimentar,
                  registrar seus testes e anotar seus próprios segredos.
                </Text>

                <View style={appStyles.kitchenGuestActions}>
                  <Pressable
                    accessibilityRole="button"
                    style={({ pressed }) => [
                      appStyles.kitchenGuestPrimary,
                      {
                        backgroundColor: colors.primary,
                        borderColor: colors.border,
                        borderWidth,
                      },
                      pressed && { opacity: 0.7 },
                    ]}
                    onPress={() => router.push('/signup')}
                  >
                    <Text
                      style={[
                        appStyles.kitchenGuestButtonText,
                        { color: colors.buttonText },
                      ]}
                    >
                      CRIAR CONTA
                    </Text>
                  </Pressable>

                  <Pressable
                    accessibilityRole="button"
                    style={({ pressed }) => [
                      appStyles.kitchenGuestSecondary,
                      {
                        backgroundColor: colors.backgroundElement,
                        borderColor: colors.border,
                        borderWidth,
                      },
                      pressed && { opacity: 0.7 },
                    ]}
                    onPress={() => router.push('/login')}
                  >
                    <Text style={[appStyles.kitchenGuestButtonText, themedText]}>
                      JÁ TENHO CONTA
                    </Text>
                  </Pressable>
                </View>
              </View>

              <View style={appStyles.kitchenSectionHeading}>
                <Text style={[appStyles.kitchenSectionLabel, themedText]}>
                  Feita para você
                </Text>
              </View>

              <View style={appStyles.kitchenBenefits}>
                <KitchenBenefit
                  icon="bookmark"
                  title="Guarde para depois"
                  description="Monte sua lista de receitas que quer provar."
                  colors={colors}
                  borderWidth={borderWidth}
                />

                <KitchenBenefit
                  icon="check"
                  title="Registre seus testes"
                  description="Anote o resultado e como ficou cada prato."
                  colors={colors}
                  borderWidth={borderWidth}
                />

                <KitchenBenefit
                  icon="user"
                  title="Do seu jeito"
                  description="Salve notas e ajustes só seus."
                  colors={colors}
                  borderWidth={borderWidth}
                />
              </View>
            </>
          ) : null}

          {loading && user ? (
            <Text style={[appStyles.emptyState, themedSecondaryText]}>
              Carregando sua cozinha...
            </Text>
          ) : null}

          {error ? (
            <View style={[themedCard, { padding: 14, borderRadius: 12 }]}>
              <Text
                accessibilityRole="alert"
                style={[appStyles.emptyState, { color: colors.primary }]}
              >
                {error}
              </Text>
            </View>
          ) : null}

          {user ? (
            <>
              <View style={appStyles.kitchenStats}>
                <KitchenStat
                  value={wishlist.length}
                  label="Quero provar"
                  colors={colors}
                  themedCard={themedCard}
                />

                <KitchenStat
                  value={tested.length}
                  label="Já testei"
                  colors={colors}
                  themedCard={themedCard}
                />

                <KitchenStat
                  value={privateNotes.length}
                  label="Minhas notas"
                  colors={colors}
                  themedCard={themedCard}
                />
              </View>

              <View style={appStyles.kitchenSectionHeading}>
                <Text style={[appStyles.kitchenSectionLabel, themedText]}>
                  Lista de desejos
                </Text>

                <Text style={[appStyles.kitchenSectionCount, themedSecondaryText]}>
                  {wishlist.length}{' '}
                  {wishlist.length === 1 ? 'receita' : 'receitas'}
                </Text>
              </View>

              {wishlist.map((recipe) => (
                <KitchenRecipeCard
                  key={recipe.id}
                  icon="bookmark"
                  title={recipe.title}
                  meta={`${recipe.prepTimeMinutes} min · ${recipe.difficulty}`}
                  onPress={() =>
                    router.push({
                      pathname: '/recipe/[id]',
                      params: { id: recipe.id },
                    })
                  }
                  colors={colors}
                  themedCard={themedCard}
                />
              ))}

              {wishlist.length === 0 && !loading ? (
                <KitchenEmpty
                  title="Sua lista está pronta para começar"
                  description="Encontre uma receita que desperte sua curiosidade e guarde para depois."
                  onPress={() => router.push('/search')}
                  colors={colors}
                  themedCard={themedCard}
                />
              ) : null}

              <View style={appStyles.kitchenSectionHeading}>
                <Text style={[appStyles.kitchenSectionLabel, themedText]}>
                  Receitas já testadas
                </Text>

                <Text style={[appStyles.kitchenSectionCount, themedSecondaryText]}>
                  {tested.length} {tested.length === 1 ? 'teste' : 'testes'}
                </Text>
              </View>

              {tested.map((recipe) => (
                <KitchenRecipeCard
                  key={recipe.id}
                  icon="check"
                  title={recipe.title}
                  meta={`${recipe.test.testedAt} · ${
                    recipe.test.satisfied
                      ? 'Ficou uma delícia'
                      : 'Quero ajustar'
                  }`}
                  photoSource={recipe.photoSource}
                  onPress={() =>
                    router.push({
                      pathname: '/recipe/[id]',
                      params: { id: recipe.id },
                    })
                  }
                  colors={colors}
                  themedCard={themedCard}
                />
              ))}

              {tested.length === 0 && !loading ? (
                <KitchenEmpty
                  title="Suas experiências ficam aqui"
                  description="Marque uma receita como testada para registrar como ela ficou."
                  onPress={() => router.push('/search')}
                  colors={colors}
                  themedCard={themedCard}
                />
              ) : null}

              <View style={appStyles.kitchenSectionHeading}>
                <Text style={[appStyles.kitchenSectionLabel, themedText]}>
                  Notas privadas
                </Text>

                <Text style={[appStyles.kitchenSectionCount, themedSecondaryText]}>
                  {privateNotes.length}{' '}
                  {privateNotes.length === 1 ? 'nota' : 'notas'}
                </Text>
              </View>

              {privateNotes.map((item) => (
                <KitchenRecipeCard
                  key={item.recipeId}
                  icon="user"
                  title="Nota da receita"
                  meta={item.note}
                  onPress={() =>
                    router.push({
                      pathname: '/recipe/[id]',
                      params: { id: item.recipeId },
                    })
                  }
                  colors={colors}
                  themedCard={themedCard}
                />
              ))}

              {privateNotes.length === 0 && !loading ? (
                <KitchenEmpty
                  title="Seu toque especial, só seu"
                  description="Adicione uma nota privada na página de qualquer receita para guardar suas adaptações."
                  onPress={() => router.push('/search')}
                  colors={colors}
                  themedCard={themedCard}
                />
              ) : null}
            </>
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <AppBottomNav />
    </View>
  );
}

function KitchenStat({
  value,
  label,
  colors,
  themedCard,
}: {
  value: number;
  label: string;
  colors: ReturnType<typeof useTheme>;
  themedCard: object;
}) {
  return (
    <View style={[appStyles.kitchenStat, themedCard]}>
      <Text style={[appStyles.kitchenStatValue, { color: colors.primary }]}>
        {value}
      </Text>

      <Text style={[appStyles.kitchenStatLabel, { color: colors.textSecondary }]}>
        {label}
      </Text>
    </View>
  );
}

function KitchenBenefit({
  icon,
  title,
  description,
  colors,
  borderWidth,
}: {
  icon: 'bookmark' | 'check' | 'user';
  title: string;
  description: string;
  colors: ReturnType<typeof useTheme>;
  borderWidth: number;
}) {
  return (
    <View
      style={[
        appStyles.kitchenBenefit,
        {
          backgroundColor: colors.backgroundElement,
          borderColor: colors.border,
          borderWidth,
        },
      ]}
    >
      <View
        style={[
          appStyles.kitchenBenefitIcon,
          {
            backgroundColor: colors.backgroundSelected,
            borderColor: colors.border,
            borderWidth,
          },
        ]}
      >
        <AppIcon name={icon} size={19} color={colors.primary} />
      </View>

      <View style={appStyles.kitchenBenefitCopy}>
        <Text style={[appStyles.kitchenBenefitTitle, { color: colors.text }]}>
          {title}
        </Text>

        <Text
          style={[
            appStyles.kitchenBenefitText,
            { color: colors.textSecondary },
          ]}
        >
          {description}
        </Text>
      </View>
    </View>
  );
}

function KitchenRecipeCard({
  icon,
  title,
  meta,
  photoSource,
  onPress,
  colors,
  themedCard,
}: {
  icon: 'bookmark' | 'check' | 'user';
  title: string;
  meta: string;
  photoSource?: { uri: string; headers: Record<string, string> };
  onPress: () => void;
  colors: ReturnType<typeof useTheme>;
  themedCard: object;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        appStyles.kitchenRecipeCard,
        themedCard,
        pressed && { opacity: 0.7 },
      ]}
    >
      {photoSource ? (
        <Image
          accessibilityLabel="Foto privada do resultado do teste"
          source={photoSource}
          style={appStyles.kitchenRecipeImage}
        />
      ) : (
        <View
          style={[
            appStyles.kitchenRecipeIcon,
            {
              backgroundColor: colors.backgroundSelected,
              borderColor: colors.border,
            },
          ]}
        >
          <AppIcon name={icon} size={19} color={colors.primary} />
        </View>
      )}

      <View style={appStyles.kitchenRecipeCopy}>
        <Text style={[appStyles.kitchenRecipeTitle, { color: colors.text }]}>
          {title}
        </Text>

        <Text
          style={[
            appStyles.kitchenRecipeMeta,
            { color: colors.textSecondary },
          ]}
          numberOfLines={2}
        >
          {meta}
        </Text>
      </View>

      <AppIcon
        name="chevron-right"
        size={19}
        color={colors.textSecondary}
      />
    </Pressable>
  );
}

function KitchenEmpty({
  title,
  description,
  onPress,
  colors,
  themedCard,
}: {
  title: string;
  description: string;
  onPress: () => void;
  colors: ReturnType<typeof useTheme>;
  themedCard: object;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        appStyles.kitchenEmpty,
        themedCard,
        pressed && { opacity: 0.7 },
      ]}
    >
      <AppIcon name="chef-hat" size={22} color={colors.primary} />

      <Text style={[appStyles.kitchenEmptyTitle, { color: colors.text }]}>
        {title}
      </Text>

      <Text
        style={[
          appStyles.kitchenEmptyText,
          { color: colors.textSecondary },
        ]}
      >
        {description}
      </Text>
    </Pressable>
  );
}