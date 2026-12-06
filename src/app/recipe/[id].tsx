import { router, useLocalSearchParams } from 'expo-router';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { VideoView, useVideoPlayer } from 'expo-video';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useEffect, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  Share,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

import { useAppState } from '@/components/app-state';
import { AppIcon } from '@/components/app-icon';
import { RecipeImage } from '@/components/recipe-image';
import { getSeasonalStatus } from '@/constants/seasonality';
import { useTheme } from '@/hooks/use-theme';
import {
  createRecipeThemeStyles,
  recipeStyles,
} from '@/styles/recipe.styles';
import {
  addRecipeComment,
  cloneRecipe,
  deleteRecipeRating,
  getIngredientSubstitutions,
  getKitchenState,
  getAuthenticatedMediaSource,
  getRecipe,
  getRecipeMediaUrl,
  removeTestedRecipe,
  removeTestPhoto,
  reportRecipe,
  savePrivateRecipeNote,
  saveRecipeRating,
  saveTestedRecipe,
  setRecipeWishlist,
  uploadTestPhoto,
  type IngredientSubstitution,
  type Recipe,
  type RecipeMedia,
  type RecipeMediaUpload,
  type RecipeReview,
  type TestedRecipe,
} from '@/services/auth-api';
import { estimateRecipeNutrition } from '@/services/recipe-nutrition';

type Tab = 'ingredients' | 'steps' | 'comments';

const reportReasons = [
  'Conteúdo ofensivo',
  'Informação incorreta',
  'Imagem inadequada',
  'Plágio',
];

function useRecipeStyles() {
  const theme = useTheme();
  const dynamicStyles = createRecipeThemeStyles(theme);

  return new Proxy(
    recipeStyles as unknown as Record<string, unknown>,
    {
      get(target, property: string | symbol) {
        if (typeof property !== 'string') {
          return Reflect.get(target, property);
        }

        const originalStyle = Reflect.get(target, property);
        const themeStyle = Reflect.get(dynamicStyles, property);

        if (!themeStyle) return originalStyle;

        return [originalStyle, themeStyle];
      },
    },
  ) as unknown as typeof recipeStyles;
}

export default function RecipeDetailScreen() {
  const styles = useRecipeStyles();
  const theme = useTheme();

  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    user,
    hiddenIngredients,
    region,
    offlineRecipes,
    saveRecipeOffline,
    removeOfflineRecipe,
    addIngredient,
    addIngredients,
    toggleSavedRecipe,
    savedRecipeIds,
    savedLists,
    saveRecipeToList,
  } = useAppState();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<Tab>('ingredients');

  const [reportVisible, setReportVisible] = useState(false);
  const [reportTarget, setReportTarget] = useState<'recipe' | 'comment'>('recipe');
  const [reportCommentId, setReportCommentId] = useState<string | undefined>();
  const [selectedReason, setSelectedReason] = useState(reportReasons[0]);
  const [reportComment, setReportComment] = useState('');

  const [commentText, setCommentText] = useState('');
  const [saveModalVisible, setSaveModalVisible] = useState(false);
  const [ratingModalVisible, setRatingModalVisible] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);

  const [feedbackVisible, setFeedbackVisible] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const [addingAllIngredients, setAddingAllIngredients] = useState(false);

  const [substitutionIngredient, setSubstitutionIngredient] = useState('');
  const [substitutions, setSubstitutions] = useState<IngredientSubstitution[]>([]);
  const [substitutionMessage, setSubstitutionMessage] = useState('');
  const [substitutionLoading, setSubstitutionLoading] = useState(false);
  const [substitutionVisible, setSubstitutionVisible] = useState(false);

  const [savingOffline, setSavingOffline] = useState(false);
  const [ratingComment, setRatingComment] = useState('');

  const [kitchenModal, setKitchenModal] = useState<'test' | 'note' | null>(null);
  const [testedRecipe, setTestedRecipe] = useState<TestedRecipe | null>(null);
  const [testedAt, setTestedAt] = useState(new Date().toISOString().slice(0, 10));
  const [showTestedAtPicker, setShowTestedAtPicker] = useState(false);
  const [satisfied, setSatisfied] = useState(true);
  const [wished, setWished] = useState(false);
  const [privateNote, setPrivateNote] = useState('');

  const [selectedTestPhoto, setSelectedTestPhoto] = useState<RecipeMediaUpload | null>(null);

  const [testPhotoSource, setTestPhotoSource] = useState<{
    uri: string;
    headers: Record<string, string>;
    photoUrl: string;
    userId: string;
  } | null>(null);

  const [cloning, setCloning] = useState(false);

  const isSaved = recipe ? savedRecipeIds.includes(recipe.id) : false;

  const isOfflineSaved = recipe
    ? offlineRecipes.some((item) => item.id === recipe.id)
    : false;

  const isRecipeAuthor = recipe?.authorId === user?.id;

  const coverImage = recipe?.media.find((item) => item.type === 'image');

  const averageRating = recipe?.averageRating?.toFixed(1) ?? '—';

  const nutrition = recipe
    ? estimateRecipeNutrition(recipe.ingredients, recipe.servings)
    : null;

  useEffect(() => {
    let active = true;

    getRecipe(id, user?.id)
      .then((item) => {
        if (active) setRecipe(item);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Não foi possível carregar a receita.',
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, user?.id]);

  useEffect(() => {
    if (!user || !id) return;

    let active = true;

    getKitchenState()
      .then((state) => {
        if (!active) return;

        setWished(state.wishlistRecipeIds.includes(id));

        const test =
          state.testedRecipes.find((item) => item.recipeId === id) ?? null;

        setTestedRecipe(test);

        if (test) setTestedAt(test.testedAt);

        setSatisfied(test?.satisfied ?? true);

        setPrivateNote(
          state.privateNotes.find((item) => item.recipeId === id)?.note ?? '',
        );
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Não foi possível carregar sua cozinha pessoal.',
          );
        }
      });

    return () => {
      active = false;
    };
  }, [id, user]);

  const testedPhotoUrl = testedRecipe?.photoUrl;

  const currentTestPhotoSource =
    user &&
    testPhotoSource !== null &&
    testPhotoSource.photoUrl === testedPhotoUrl &&
    testPhotoSource.userId === user.id
      ? testPhotoSource
      : null;

  useEffect(() => {
    if (!user || !testedPhotoUrl) return;

    let active = true;

    getAuthenticatedMediaSource(testedPhotoUrl)
      .then((source) => {
        if (active) {
          setTestPhotoSource({
            ...source,
            photoUrl: testedPhotoUrl,
            userId: user.id,
          });
        }
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Não foi possível carregar a foto do teste.',
          );
        }
      });

    return () => {
      active = false;
    };
  }, [testedPhotoUrl, user]);

  const restrictionMatches =
    recipe?.ingredients
      .filter((recipeIngredient) =>
        hiddenIngredients.some((restrictedIngredient) =>
          recipeIngredient.name
            .toLocaleLowerCase()
            .includes(restrictedIngredient.toLocaleLowerCase()),
        ),
      )
      .map((ingredient) => ingredient.name) ?? [];

  function openReport(target: 'recipe' | 'comment', commentId?: string) {
    setReportTarget(target);
    setReportCommentId(commentId);
    setReportVisible(true);
  }

  function handleTestedAtChange(date?: Date) {
    setShowTestedAtPicker(false);

    if (!date) return;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    setTestedAt(`${year}-${month}-${day}`);
  }

  async function submitComment() {
    if (!user) {
      router.push('/login');
      return;
    }

    if (!recipe || !commentText.trim()) return;

    try {
      const comment = await addRecipeComment(recipe.id, commentText.trim());

      setRecipe((current) =>
        current
          ? { ...current, comments: [...current.comments, comment] }
          : current,
      );

      setCommentText('');
      setError('');
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível enviar o comentário.',
      );
    }
  }

  async function submitRating() {
    if (!user) {
      router.push('/login');
      return;
    }

    if (!recipe || !selectedRating) return;

    try {
      const rating = await saveRecipeRating(
        recipe.id,
        selectedRating,
        ratingComment,
      );

      setRecipe((current) =>
        current ? { ...current, ...rating } : current,
      );

      setRatingModalVisible(false);
      setSelectedRating(0);
      setRatingComment('');
      setError('');
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível salvar a avaliação.',
      );
    }
  }

  async function removeMyRating() {
    if (!recipe) return;

    try {
      const result = await deleteRecipeRating(recipe.id);

      setRecipe((current) =>
        current ? { ...current, ...result } : current,
      );

      setFeedbackMessage('Sua avaliação foi excluída.');
      setFeedbackVisible(true);
      setError('');
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível excluir sua avaliação.',
      );
    }
  }

  async function openSubstitutions(ingredient: string) {
    if (!recipe) return;

    setSubstitutionIngredient(ingredient);
    setSubstitutions([]);
    setSubstitutionMessage('');
    setSubstitutionVisible(true);
    setSubstitutionLoading(true);

    try {
      const result = await getIngredientSubstitutions(recipe.id, ingredient);

      setSubstitutions(result.alternatives);
      setSubstitutionMessage(result.message ?? '');
    } catch (actionError) {
      setSubstitutionMessage(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível buscar substituições.',
      );
    } finally {
      setSubstitutionLoading(false);
    }
  }

  async function toggleOfflineSave() {
    if (!recipe || !user || savingOffline) return;

    setSavingOffline(true);
    setError('');

    try {
      if (isOfflineSaved) {
        await removeOfflineRecipe(recipe.id);
        setFeedbackMessage('Receita removida do acesso offline.');
      } else {
        await saveRecipeOffline(recipe);
        setFeedbackMessage('Receita salva para acesso offline.');
      }

      setFeedbackVisible(true);
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível atualizar o acesso offline.',
      );
    } finally {
      setSavingOffline(false);
    }
  }

  async function toggleWishlist() {
    if (!recipe || !user) {
      router.push('/login');
      return;
    }

    try {
      await setRecipeWishlist(recipe.id, !wished);

      setWished((current) => !current);

      setFeedbackMessage(
        wished
          ? 'Receita removida da lista de desejos.'
          : 'Receita adicionada à lista de desejos.',
      );

      setFeedbackVisible(true);
      setError('');
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível atualizar a lista de desejos.',
      );
    }
  }

  async function handleClone() {
    if (!recipe || !user || cloning) {
      if (!user) router.push('/login');
      return;
    }

    setCloning(true);
    setError('');

    try {
      const cloned = await cloneRecipe(recipe.id);

      router.replace({
        pathname: '/recipe/[id]',
        params: { id: cloned.id },
      });
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível clonar a receita.',
      );
    } finally {
      setCloning(false);
    }
  }

  async function handleShare() {
    if (!recipe) return;

    try {
      await Share.share({
        title: recipe.title,
        message: `${recipe.title}\n${recipe.description}\n${recipe.prepTimeMinutes} min · ${recipe.difficulty} · ${recipe.servings} porções`,
      });
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível compartilhar a receita.',
      );
    }
  }

  async function submitTestResult() {
    if (!recipe) return;

    try {
      const result = await saveTestedRecipe(
        recipe.id,
        testedAt,
        satisfied,
      );

      const savedTest = selectedTestPhoto
        ? {
            ...result,
            photoUrl: (
              await uploadTestPhoto(recipe.id, selectedTestPhoto)
            ).photoUrl,
          }
        : {
            ...result,
            photoUrl: testedRecipe?.photoUrl ?? null,
          };

      setTestedRecipe(savedTest);
      setSelectedTestPhoto(null);
      setShowTestedAtPicker(false);
      setKitchenModal(null);
      setFeedbackMessage('Teste registrado na sua cozinha pessoal.');
      setFeedbackVisible(true);
      setError('');
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível registrar o teste.',
      );
    }
  }

  async function chooseTestPhoto() {
    setError('');

    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        setError('Permita o acesso às fotos para anexar o resultado do teste.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.85,
      });

      if (result.canceled) return;

      const asset = result.assets[0];

      setSelectedTestPhoto({
        uri: asset.uri,
        name: asset.fileName ?? `teste-${Date.now()}.jpg`,
        type: asset.mimeType ?? 'image/jpeg',
        file: asset.file,
      });
    } catch (photoError) {
      setError(
        photoError instanceof Error
          ? photoError.message
          : 'Não foi possível escolher a foto do teste.',
      );
    }
  }

  async function deleteTestPhoto() {
    if (!recipe) return;

    try {
      await removeTestPhoto(recipe.id);

      setTestedRecipe((current) =>
        current ? { ...current, photoUrl: null } : current,
      );

      setTestPhotoSource(null);
      setSelectedTestPhoto(null);
      setError('');
    } catch (photoError) {
      setError(
        photoError instanceof Error
          ? photoError.message
          : 'Não foi possível remover a foto do teste.',
      );
    }
  }

  async function removeTestResult() {
    if (!recipe) return;

    try {
      await removeTestedRecipe(recipe.id);

      setTestedRecipe(null);
      setTestPhotoSource(null);
      setSelectedTestPhoto(null);
      setShowTestedAtPicker(false);
      setKitchenModal(null);
      setFeedbackMessage('Registro de teste removido.');
      setFeedbackVisible(true);
      setError('');
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível remover o registro.',
      );
    }
  }

  async function submitPrivateNote() {
    if (!recipe) return;

    try {
      const result = await savePrivateRecipeNote(
        recipe.id,
        privateNote,
      );

      setPrivateNote(result.note);
      setKitchenModal(null);

      setFeedbackMessage(
        result.note ? 'Nota privada salva.' : 'Nota privada removida.',
      );

      setFeedbackVisible(true);
      setError('');
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível salvar a nota privada.',
      );
    }
  }

  function openRatingForm() {
    if (!user) {
      router.push('/login');
      return;
    }

    setSelectedRating(recipe?.userReview?.rating ?? 0);
    setRatingComment(recipe?.userReview?.comment ?? '');
    setRatingModalVisible(true);
  }

  async function submitReport() {
    if (!user) {
      router.push('/login');
      return;
    }

    if (!recipe) return;

    try {
      await reportRecipe({
        recipeId: recipe.id,
        targetType: reportTarget,
        commentId: reportCommentId,
        reason: selectedReason,
        details: reportComment,
      });

      setReportVisible(false);
      setReportComment('');
      setFeedbackMessage('Denúncia enviada.');
      setFeedbackVisible(true);
      setError('');
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível enviar a denúncia.',
      );
    }
  }

  async function addAllIngredients() {
    if (!user) {
      router.push('/login');
      return;
    }

    if (!recipe || addingAllIngredients) return;

    setAddingAllIngredients(true);
    setError('');

    try {
      await addIngredients(
        recipe.ingredients.map(
          (ingredient) =>
            `${ingredient.quantity} ${ingredient.name}`.trim(),
        ),
      );

      setFeedbackMessage('Ingredientes adicionados à lista!');
      setFeedbackVisible(true);
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : 'Não foi possível adicionar os ingredientes.',
      );
    } finally {
      setAddingAllIngredients(false);
    }
  }

  if (loading || !recipe || recipe.id !== id) {
    return (
      <View style={styles.screen}>
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <AppIcon
                name="arrow-left"
                size={20}
                color={theme.text}
              />
            </Pressable>

            <Text style={styles.headerTitle}>Receita</Text>
          </View>

          <Text style={styles.description}>
            {loading
              ? 'Carregando receita...'
              : error || 'Receita não encontrada.'}
          </Text>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <Pressable
            accessibilityLabel="Voltar"
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <AppIcon
              name="arrow-left"
              size={20}
              color={theme.text}
            />
          </Pressable>

          <Text numberOfLines={1} style={styles.headerTitle}>
            {recipe.title}
          </Text>

          <Pressable
            style={styles.headerSave}
            onPress={() =>
              user ? setSaveModalVisible(true) : router.push('/login')
            }
          >
            <AppIcon
              name="bookmark"
              size={20}
              color={theme.primary}
            />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            {coverImage ? (
              <RecipeImage
                uri={getRecipeMediaUrl(coverImage.url)}
                style={styles.heroImage}
                iconSize={48}
              />
            ) : (
              <AppIcon
                name="chef-hat"
                size={48}
                color={theme.textSecondary}
              />
            )}

            <Pressable
              style={styles.favoriteButton}
              onPress={() =>
                user ? setSaveModalVisible(true) : router.push('/login')
              }
            >
              <AppIcon
                name="heart"
                size={22}
                color={isSaved ? theme.primary : theme.textSecondary}
              />
            </Pressable>
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>{recipe.title}</Text>

            <Text style={styles.meta}>
              Por {recipe.author} • Dificuldade {recipe.difficulty}
            </Text>

            {recipe.originalRecipeId ? (
              <Text style={styles.offlineNotice}>
                Versão adaptada de outra receita da comunidade.
              </Text>
            ) : null}

            {recipe.offlineCopy ? (
              <Text style={styles.offlineNotice}>
                Cópia offline: fotos, áudio, vídeos e interações precisam de
                internet.
              </Text>
            ) : null}

            {restrictionMatches.length > 0 ? (
              <Text style={styles.restrictionNotice}>
                Atenção: esta receita contém ingrediente(s) marcados no seu
                perfil ({restrictionMatches.join(', ')}). Confira rótulos e
                possíveis contaminações.
              </Text>
            ) : null}

            {recipe.tags.length ? (
              <Text style={styles.recipeTags}>
                {recipe.tags.join(' · ')}
              </Text>
            ) : null}

            <Text style={styles.description}>
              {recipe.description}
            </Text>

            <View style={styles.stats}>
              <View style={styles.statItem}>
                <AppIcon
                  name="chef-hat"
                  size={16}
                  color={theme.textSecondary}
                />
                <Text style={styles.stat}>
                  {recipe.prepTimeMinutes} min
                </Text>
              </View>

              <View style={styles.statItem}>
                <AppIcon
                  name="shopping-basket"
                  size={16}
                  color={theme.textSecondary}
                />
                <Text style={styles.stat}>
                  {recipe.servings} porções
                </Text>
              </View>

              <View style={styles.statItem}>
                <AppIcon
                  name="star"
                  size={16}
                  color="#DCA52A"
                />
                <Text style={styles.stat}>
                  {averageRating} ({recipe.ratingCount})
                </Text>
              </View>
            </View>

            <View style={styles.nutritionCard}>
              <Text style={styles.nutritionTitle}>
                Estimativa nutricional por porção · TACO
              </Text>

              {nutrition && nutrition.matchedIngredients > 0 ? (
                <>
                  <Text style={styles.nutritionValues}>
                    {nutrition.kcal} kcal · {nutrition.protein} g proteínas ·{' '}
                    {nutrition.carbs} g carboidratos · {nutrition.fat} g
                    gorduras
                  </Text>

                  {nutrition.matchedIngredients <
                  nutrition.totalIngredients ? (
                    <Text style={styles.nutritionDisclaimer}>
                      Cálculo parcial: {nutrition.matchedIngredients} de{' '}
                      {nutrition.totalIngredients} ingredientes reconhecidos.
                    </Text>
                  ) : null}
                </>
              ) : (
                <Text style={styles.nutritionDisclaimer}>
                  Sem estimativa: selecione descritores da TACO e informe as
                  quantidades em gramas ou kg.
                </Text>
              )}

              {nutrition?.unmatchedIngredients.length ? (
                <Text style={styles.nutritionDisclaimer}>
                  Pendências:{' '}
                  {nutrition.unmatchedIngredients
                    .map(({ name, reason }) =>
                      `${name} (${
                        reason === 'not-in-taco'
                          ? 'selecione um descritor TACO'
                          : 'use g ou kg'
                      })`,
                    )
                    .join('; ')}
                  .
                </Text>
              ) : null}

              <Text style={styles.nutritionDisclaimer}>
                Fonte: TACO, 4ª edição (NEPA/Unicamp, 2011), por 100 g. Medidas
                caseiras e itens sem correspondência única não entram no
                cálculo.
              </Text>
            </View>

            <View style={styles.tabs}>
              {(
                [
                  ['ingredients', 'Ingredientes'],
                  ['steps', 'Passos'],
                  ['comments', 'Comentários'],
                ] as const
              ).map(([value, label]) => (
                <Pressable
                  key={value}
                  onPress={() => setTab(value)}
                  style={[
                    styles.tab,
                    tab === value && styles.activeTab,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      tab === value && styles.activeTabText,
                    ]}
                  >
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>

            {tab === 'ingredients' && (
              <Ingredients
                ingredients={recipe.ingredients}
                region={region}
                addingAll={addingAllIngredients}
                onAddAll={() => void addAllIngredients()}
                onSubstitute={(ingredient) =>
                  void openSubstitutions(ingredient)
                }
                onAdd={(ingredient, quantity) => {
                  if (!user) {
                    router.push('/login');
                    return;
                  }

                  void addIngredient(`${quantity} ${ingredient}`.trim())
                    .then(() => {
                      setFeedbackMessage('Ingrediente adicionado com sucesso!');
                      setFeedbackVisible(true);
                    })
                    .catch((actionError: unknown) =>
                      setError(
                        actionError instanceof Error
                          ? actionError.message
                          : 'Não foi possível adicionar o ingrediente.',
                      ),
                    );
                }}
              />
            )}

            {tab === 'steps' && (
              <>
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    router.push({
                      pathname: '/preparation/[id]',
                      params: { id: recipe.id },
                    })
                  }
                  style={styles.preparationButton}
                >
                  <Text style={styles.preparationButtonText}>
                    Abrir modo de preparo guiado
                  </Text>
                </Pressable>

                <Steps steps={recipe.steps} media={recipe.media} />
              </>
            )}

            {tab === 'comments' && (
              <>
                <Reviews
                  reviews={recipe.reviews}
                  userId={user?.id}
                  onDelete={() => void removeMyRating()}
                />

                <Comments
                  comments={recipe.comments}
                  text={commentText}
                  canWrite={Boolean(user)}
                  setText={setCommentText}
                  onLogin={() => router.push('/login')}
                  onAdd={() => void submitComment()}
                  onReport={(commentId) =>
                    openReport('comment', commentId)
                  }
                />
              </>
            )}

            {error ? (
              <Text accessibilityRole="alert" style={styles.errorText}>
                {error}
              </Text>
            ) : null}

            {user ? (
              <Pressable onPress={() => openReport('recipe')}>
                <Text style={styles.reportLink}>Denunciar receita</Text>
              </Pressable>
            ) : null}

            {user ? (
              <View style={styles.bottomActions}>
                {!isRecipeAuthor ? (
                  <Pressable
                    style={styles.rateButton}
                    onPress={openRatingForm}
                  >
                    <Text style={styles.actionText}>
                      {recipe.userReview
                        ? 'Editar avaliação'
                        : 'Avaliar'}
                    </Text>
                  </Pressable>
                ) : null}

                <Pressable
                  style={styles.saveButton}
                  onPress={() => setSaveModalVisible(true)}
                >
                  <Text style={styles.saveText}>
                    {isSaved ? 'Salva' : 'Salvar'}
                  </Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.guestActions}>
                <Pressable
                  style={[styles.saveButton, styles.guestSaveButton]}
                  onPress={() => router.push('/login')}
                >
                  <Text style={styles.saveText}>
                    Entre para avaliar ou salvar receitas
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={() => void handleShare()}
                  style={styles.kitchenButton}
                >
                  <Text style={styles.kitchenButtonText}>
                    Compartilhar receita
                  </Text>
                </Pressable>
              </View>
            )}

            {user ? (
              <Pressable
                accessibilityRole="button"
                disabled={savingOffline}
                style={styles.offlineButton}
                onPress={() => void toggleOfflineSave()}
              >
                <Text style={styles.actionText}>
                  {savingOffline
                    ? 'Salvando...'
                    : isOfflineSaved
                      ? 'Remover acesso offline'
                      : 'Salvar para acesso offline'}
                </Text>
              </Pressable>
            ) : null}

            {user ? (
              <View style={styles.kitchenActions}>
                <Pressable
                  accessibilityRole="button"
                  disabled={cloning}
                  onPress={() => void handleClone()}
                  style={styles.kitchenButton}
                >
                  <Text style={styles.kitchenButtonText}>
                    {cloning
                      ? 'Clonando receita...'
                      : 'Clonar receita para minha coleção'}
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={() => void handleShare()}
                  style={styles.kitchenButton}
                >
                  <Text style={styles.kitchenButtonText}>
                    Compartilhar receita
                  </Text>
                </Pressable>
              </View>
            ) : null}

            {user ? (
              <View style={styles.kitchenActions}>
                <Pressable
                  style={[
                    styles.kitchenButton,
                    wished && styles.kitchenButtonActive,
                  ]}
                  onPress={() => void toggleWishlist()}
                >
                  <Text
                    style={[
                      styles.kitchenButtonText,
                      wished && styles.kitchenButtonTextActive,
                    ]}
                  >
                    {wished
                      ? 'Na lista de desejos'
                      : 'Adicionar à lista de desejos'}
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.kitchenButton,
                    testedRecipe && styles.kitchenButtonActive,
                  ]}
                  onPress={() => setKitchenModal('test')}
                >
                  <Text
                    style={[
                      styles.kitchenButtonText,
                      testedRecipe && styles.kitchenButtonTextActive,
                    ]}
                  >
                    {testedRecipe
                      ? `Já testei · ${testedRecipe.testedAt}`
                      : 'Marcar como já testei'}
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.kitchenButton,
                    privateNote && styles.kitchenButtonActive,
                  ]}
                  onPress={() => setKitchenModal('note')}
                >
                  <Text
                    style={[
                      styles.kitchenButtonText,
                      privateNote && styles.kitchenButtonTextActive,
                    ]}
                  >
                    {privateNote
                      ? 'Editar nota privada'
                      : 'Adicionar nota privada'}
                  </Text>
                </Pressable>
              </View>
            ) : null}
          </View>
        </ScrollView>
      </SafeAreaView>

      {user ? (
        <Modal
          visible={reportVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setReportVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.reportModal}>
              <Text style={styles.modalTitle}>
                Denunciar{' '}
                {reportTarget === 'recipe' ? 'receita' : 'comentário'}
              </Text>

              <Text style={styles.modalLabel}>MOTIVO</Text>

              <View style={styles.reasonList}>
                {reportReasons.map((reason) => (
                  <Pressable
                    key={reason}
                    onPress={() => setSelectedReason(reason)}
                    style={styles.reasonRow}
                  >
                    <View
                      style={[
                        styles.radio,
                        selectedReason === reason && styles.radioSelected,
                      ]}
                    />
                    <Text style={styles.reasonText}>{reason}</Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.modalLabel}>DETALHES (OPCIONAL)</Text>

              <TextInput
                multiline
                value={reportComment}
                onChangeText={setReportComment}
                style={styles.reportInput}
                placeholder="Conte mais sobre o problema..."
                placeholderTextColor={theme.textSecondary}
              />

              <View style={styles.modalActions}>
                <Pressable
                  style={styles.cancelButton}
                  onPress={() => setReportVisible(false)}
                >
                  <Text style={styles.actionText}>Cancelar</Text>
                </Pressable>

                <Pressable
                  style={styles.dangerButton}
                  onPress={() => void submitReport()}
                >
                  <Text style={styles.saveText}>Denunciar</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      ) : null}

      {user ? (
        <Modal
          visible={saveModalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setSaveModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.reportModal}>
              <Text style={styles.modalTitleSave}>
                {isSaved ? 'Receita salva' : 'Salvar receita'}
              </Text>

              {!isSaved && (
                <Pressable
                  style={styles.saveOption}
                  onPress={() => {
                    void toggleSavedRecipe(recipe.id)
                      .then(() => setSaveModalVisible(false))
                      .catch((actionError: unknown) =>
                        setError(
                          actionError instanceof Error
                            ? actionError.message
                            : 'Não foi possível salvar a receita.',
                        ),
                      );
                  }}
                >
                  <Text style={styles.saveOptionText}>
                    Salvar nos favoritos
                  </Text>
                </Pressable>
              )}

              {savedLists.map((list) => (
                <Pressable
                  key={list.id}
                  style={styles.saveOption}
                  onPress={() => {
                    void saveRecipeToList(recipe.id, list.id)
                      .then(() => setSaveModalVisible(false))
                      .catch((actionError: unknown) =>
                        setError(
                          actionError instanceof Error
                            ? actionError.message
                            : 'Não foi possível salvar na lista.',
                        ),
                      );
                  }}
                >
                  <Text style={styles.saveOptionText}>
                    Salvar em {list.name}
                  </Text>
                </Pressable>
              ))}

              {isSaved && (
                <Pressable
                  style={styles.removeSaveOption}
                  onPress={() => {
                    void toggleSavedRecipe(recipe.id)
                      .then(() => setSaveModalVisible(false))
                      .catch((actionError: unknown) =>
                        setError(
                          actionError instanceof Error
                            ? actionError.message
                            : 'Não foi possível atualizar favoritos.',
                        ),
                      );
                  }}
                >
                  <Text style={styles.removeSaveText}>
                    Remover dos favoritos
                  </Text>
                </Pressable>
              )}

              <Pressable
                style={styles.cancelButton}
                onPress={() => setSaveModalVisible(false)}
              >
                <Text style={styles.actionText}>Cancelar</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      ) : null}

      {user ? (
        <Modal
          visible={ratingModalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setRatingModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.reportModal}>
              <Text style={styles.modalTitleSave}>
                {recipe.userReview
                  ? 'Edite sua avaliação'
                  : 'Avalie esta receita'}
              </Text>

              <Text style={styles.ratingHint}>
                Como foi sua experiência?
              </Text>

              <View style={styles.starPicker}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Pressable
                    key={star}
                    accessibilityRole="button"
                    accessibilityLabel={`${star} estrelas`}
                    accessibilityState={{
                      selected: star <= selectedRating,
                    }}
                    onPress={() => setSelectedRating(star)}
                  >
                    <AppIcon
                      name="star"
                      size={34}
                      color={
                        star <= selectedRating
                          ? '#DCA52A'
                          : theme.textSecondary
                      }
                    />
                  </Pressable>
                ))}
              </View>

              <TextInput
                value={ratingComment}
                onChangeText={setRatingComment}
                multiline
                maxLength={1000}
                placeholder="Conte sua experiência (opcional)"
                placeholderTextColor={theme.textSecondary}
                style={styles.reviewInput}
              />

              <View style={styles.modalActions}>
                <Pressable
                  style={styles.cancelButton}
                  onPress={() => setRatingModalVisible(false)}
                >
                  <Text style={styles.actionText}>Cancelar</Text>
                </Pressable>

                <Pressable
                  disabled={!selectedRating}
                  style={[
                    styles.saveButton,
                    !selectedRating && styles.disabledButton,
                  ]}
                  onPress={() => void submitRating()}
                >
                  <Text style={styles.saveText}>Enviar</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      ) : null}

      <Modal
        visible={substitutionVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setSubstitutionVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.reportModal}>
            <Text style={styles.modalTitleSave}>
              Alternativas para {substitutionIngredient}
            </Text>

            <Text style={styles.ratingHint}>
              Sugestões aproximadas; podem alterar sabor e textura. A escolha
              não altera a receita original.
            </Text>

            {substitutionLoading ? (
              <Text style={styles.commentText}>
                Buscando alternativas...
              </Text>
            ) : null}

            {!substitutionLoading &&
              substitutions.map((alternative) => (
                <View
                  key={alternative.name}
                  style={styles.substitutionOption}
                >
                  <Text style={styles.substitutionName}>
                    {alternative.name}
                  </Text>

                  <Text style={styles.substitutionDetail}>
                    Proporção: {alternative.ratio}
                  </Text>

                  <Text style={styles.substitutionDetail}>
                    {alternative.reason}
                  </Text>
                </View>
              ))}

            {!substitutionLoading && substitutionMessage ? (
              <Text style={styles.commentText}>
                {substitutionMessage}
              </Text>
            ) : null}

            <Text style={styles.safetyNotice}>
              Em caso de alergia ou intolerância, confirme os ingredientes no
              rótulo e evite contaminação cruzada. Esta sugestão não é garantia
              de segurança.
            </Text>

            <Pressable
              style={styles.cancelButton}
              onPress={() => setSubstitutionVisible(false)}
            >
              <Text style={styles.actionText}>Fechar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {user ? (
        <Modal
          visible={kitchenModal !== null}
          transparent
          animationType="slide"
          onRequestClose={() => {
            setShowTestedAtPicker(false);
            setKitchenModal(null);
          }}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.reportModal}>
              {kitchenModal === 'test' ? (
                <>
                  <Text style={styles.modalTitleSave}>
                    Como foi o teste?
                  </Text>

                  <Text style={styles.modalLabel}>DATA</Text>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Selecionar data do teste: ${testedAt.split('-').reverse().join('/')}`}
                    onPress={() => setShowTestedAtPicker(true)}
                    style={styles.reportInput}
                  >
                    <Text style={styles.commentText}>
                      {testedAt.split('-').reverse().join('/')}  ·  Selecionar data
                    </Text>
                  </Pressable>

                  {showTestedAtPicker ? (
                    <DateTimePicker
                      value={new Date(`${testedAt}T12:00:00`)}
                      mode="date"
                      display="calendar"
                      maximumDate={new Date()}
                      onChange={(event, date) => {
                        if (event.type === 'dismissed') {
                          setShowTestedAtPicker(false);
                          return;
                        }

                        if (date) {
                          const year = date.getFullYear();
                          const month = String(date.getMonth() + 1).padStart(2, '0');
                          const day = String(date.getDate()).padStart(2, '0');

                          setTestedAt(`${year}-${month}-${day}`);
                        }

                        setShowTestedAtPicker(false);
                      }}
                    />
                  ) : null}

                  <Text style={styles.modalLabel}>RESULTADO</Text>

                  <View style={styles.reasonList}>
                    <Pressable
                      style={styles.reasonRow}
                      onPress={() => setSatisfied(true)}
                    >
                      <View
                        style={[
                          styles.radio,
                          satisfied && styles.radioSelected,
                        ]}
                      />
                      <Text style={styles.reasonText}>
                        Resultado satisfatório
                      </Text>
                    </Pressable>

                    <Pressable
                      style={styles.reasonRow}
                      onPress={() => setSatisfied(false)}
                    >
                      <View
                        style={[
                          styles.radio,
                          !satisfied && styles.radioSelected,
                        ]}
                      />
                      <Text style={styles.reasonText}>
                        Precisa de ajustes
                      </Text>
                    </Pressable>
                  </View>

                  <Text style={styles.modalLabel}>
                    FOTO DO RESULTADO (PRIVADA)
                  </Text>

                  {selectedTestPhoto ? (
                    <Image
                      source={{ uri: selectedTestPhoto.uri }}
                      style={styles.testPhotoPreview}
                    />
                  ) : currentTestPhotoSource ? (
                    <Image
                      source={currentTestPhotoSource}
                      style={styles.testPhotoPreview}
                    />
                  ) : null}

                  <View style={styles.testPhotoActions}>
                    <Pressable
                      accessibilityRole="button"
                      style={styles.photoButton}
                      onPress={() => void chooseTestPhoto()}
                    >
                      <Text style={styles.photoButtonText}>
                        {selectedTestPhoto || testedRecipe?.photoUrl
                          ? 'Escolher outra foto'
                          : 'Adicionar foto'}
                      </Text>
                    </Pressable>

                    {selectedTestPhoto ? (
                      <Pressable
                        accessibilityRole="button"
                        style={styles.photoRemoveButton}
                        onPress={() => setSelectedTestPhoto(null)}
                      >
                        <Text style={styles.photoRemoveText}>
                          Desfazer
                        </Text>
                      </Pressable>
                    ) : null}

                    {!selectedTestPhoto && testedRecipe?.photoUrl ? (
                      <Pressable
                        accessibilityRole="button"
                        style={styles.photoRemoveButton}
                        onPress={() => void deleteTestPhoto()}
                      >
                        <Text style={styles.photoRemoveText}>
                          Remover foto
                        </Text>
                      </Pressable>
                    ) : null}
                  </View>

                  <View style={styles.modalActions}>
                    {testedRecipe ? (
                      <Pressable
                        style={styles.cancelButton}
                        onPress={() => void removeTestResult()}
                      >
                        <Text style={styles.actionText}>Remover</Text>
                      </Pressable>
                    ) : null}

                    <Pressable
                      style={styles.saveButton}
                      onPress={() => void submitTestResult()}
                    >
                      <Text style={styles.saveText}>Salvar</Text>
                    </Pressable>
                  </View>
                </>
              ) : (
                <>
                  <Text style={styles.modalTitleSave}>
                    Nota privada
                  </Text>

                  <Text style={styles.ratingHint}>
                    Visível somente para você.
                  </Text>

                  <TextInput
                    value={privateNote}
                    onChangeText={setPrivateNote}
                    multiline
                    maxLength={2000}
                    placeholder="Adaptações, lembretes ou ajustes..."
                    placeholderTextColor={theme.textSecondary}
                    style={styles.reviewInput}
                  />

                  <View style={styles.modalActions}>
                    <Pressable
                      style={styles.cancelButton}
                      onPress={() => setKitchenModal(null)}
                    >
                      <Text style={styles.actionText}>Cancelar</Text>
                    </Pressable>

                    <Pressable
                      style={styles.saveButton}
                      onPress={() => void submitPrivateNote()}
                    >
                      <Text style={styles.saveText}>Salvar</Text>
                    </Pressable>
                  </View>
                </>
              )}
            </View>
          </View>
        </Modal>
      ) : null}

      {feedbackVisible && (
        <Pressable
          style={styles.feedbackToast}
          onPress={() => setFeedbackVisible(false)}
        >
          <AppIcon
            name="check"
            size={18}
            color={theme.buttonText}
          />
          <Text style={styles.feedbackText}>
            {feedbackMessage}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

function Ingredients({
  ingredients,
  region,
  addingAll,
  onAdd,
  onAddAll,
  onSubstitute,
}: {
  ingredients: Recipe['ingredients'];
  region: ReturnType<typeof useAppState>['region'];
  addingAll: boolean;
  onAdd: (name: string, quantity: string) => void;
  onAddAll: () => void;
  onSubstitute: (name: string) => void;
}) {
  const styles = useRecipeStyles();
  const theme = useTheme();

  function getSeasonalityMessage(
    status: ReturnType<typeof getSeasonalStatus>,
  ) {
    switch (status) {
      case 'in-season':
        return {
          title: 'Está na época de colheita!',
        };

      case 'off-season':
        return {
          title: 'Fora da época de colheita',
        };

      case 'estimated-in-season':
        return {
          title: 'Época provável de colheita!',
        };

      case 'estimated-off-season':
        return {
          title: 'Fora do período provável de colheita',
        };

      default:
        return {
          title: 'Ainda não temos informações sobre a safra',
        };
    }
  }

  return (
    <View style={styles.tabContent}>
      <Pressable
        accessibilityRole="button"
        disabled={addingAll}
        onPress={onAddAll}
        style={[
          styles.addAllButton,
          addingAll && styles.disabledButton,
        ]}
      >
        <Text style={styles.addAllText}>
          {addingAll
            ? 'Adicionando ingredientes...'
            : 'Adicionar todos à lista de compras'}
        </Text>
      </Pressable>

      <Text style={styles.seasonality}>
        {region
          ? `Consulta de safra para a região ${region}. As informações podem ser confirmadas ou estimadas, dependendo do ingrediente.`
          : 'Informe sua região no perfil para consultar a época de colheita dos ingredientes.'}
      </Text>

      {ingredients.map((ingredient, index) => {
        const status = getSeasonalStatus(ingredient.name, region);
        const seasonality = getSeasonalityMessage(status);

        return (
          <View
            key={`${ingredient.name}-${index}`}
            style={styles.ingredientRow}
          >
            <View style={styles.ingredientCopy}>
              <Text style={styles.ingredient}>
                {ingredient.quantity ? `${ingredient.quantity} ` : ''}
                {ingredient.name}
              </Text>

              <Text
                style={[
                  styles.seasonality,
                  (status === 'off-season' ||
                    status === 'estimated-off-season') &&
                    styles.seasonalityOffSeason,
                ]}
              >
                {seasonality.title}
              </Text>

              {status === 'estimated-in-season' ||
              status === 'estimated-off-season' ? (
                <Text style={styles.seasonality}>
                  Atenção: período estimado, não uma confirmação da colheita.
                </Text>
              ) : null}
            </View>

            <View style={styles.ingredientActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Adicionar ${ingredient.name} à lista`}
                onPress={() =>
                  onAdd(ingredient.name, ingredient.quantity)
                }
              >
                <AppIcon
                  name="list-plus"
                  size={17}
                  color={theme.primary}
                />
                <Text style={styles.addToList}>LISTA</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Ver substituições para ${ingredient.name}`}
                onPress={() => onSubstitute(ingredient.name)}
              >
                <Text style={styles.substituteAction}>TROCAR</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Steps({
  steps,
  media,
}: {
  steps: Recipe['steps'];
  media: Recipe['media'];
}) {
  const styles = useRecipeStyles();

  const audio = media.find((item) => item.type === 'audio');
  const video = media.find((item) => item.type === 'video');

  const [showVideo, setShowVideo] = useState(false);

  return (
    <View style={styles.tabContent}>
      {audio || video ? (
        <View style={styles.mediaActions}>
          {audio ? <RecipeAudioControls media={audio} /> : null}

          {video ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => setShowVideo((visible) => !visible)}
              style={[styles.mediaAction, styles.videoAction]}
            >
              <Text style={styles.mediaActionText}>
                {showVideo ? 'Ocultar vídeo' : 'Ver vídeo'}
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {showVideo && video ? (
        <InlineRecipeVideo media={video} />
      ) : null}

      {steps.map((step, index) => (
        <View
          key={`${index}-${step}`}
          style={styles.stepRow}
        >
          <Text style={styles.stepNumber}>{index + 1}</Text>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}
    </View>
  );
}

function RecipeAudioControls({ media }: { media: RecipeMedia }) {
  const styles = useRecipeStyles();

  const player = useAudioPlayer(getRecipeMediaUrl(media.url));
  const status = useAudioPlayerStatus(player);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() =>
        status.playing ? player.pause() : player.play()
      }
      style={[styles.mediaAction, styles.audioAction]}
    >
      <Text style={styles.mediaActionText}>
        {status.playing ? 'Pausar áudio' : 'Ouvir áudio'}
      </Text>
    </Pressable>
  );
}

function InlineRecipeVideo({ media }: { media: RecipeMedia }) {
  const styles = useRecipeStyles();

  const player = useVideoPlayer(getRecipeMediaUrl(media.url));

  return (
    <VideoView
      player={player}
      nativeControls
      playsInline
      contentFit="contain"
      style={styles.mediaPlayer}
    />
  );
}

function Comments({
  comments,
  text,
  canWrite,
  setText,
  onLogin,
  onAdd,
  onReport,
}: {
  comments: Recipe['comments'];
  text: string;
  canWrite: boolean;
  setText: (value: string) => void;
  onLogin: () => void;
  onAdd: () => void;
  onReport: (commentId: string) => void;
}) {
  const styles = useRecipeStyles();
  const theme = useTheme();

  return (
    <View style={styles.tabContent}>
      {comments.map((comment) => (
        <View
          key={comment.id}
          style={styles.commentCard}
        >
          <View style={styles.commentLine}>
            <Text style={styles.commentAuthor}>
              {comment.author}
            </Text>

            {canWrite ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Denunciar comentário"
                onPress={() => onReport(comment.id)}
              >
                <AppIcon
                  name="flag"
                  size={18}
                  color={theme.primary}
                />
              </Pressable>
            ) : null}
          </View>

          <Text style={styles.commentText}>
            {comment.text}
          </Text>
        </View>
      ))}

      {comments.length === 0 ? (
        <Text style={styles.commentText}>
          Ainda não há comentários.
        </Text>
      ) : null}

      {canWrite ? (
        <>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Escreva um comentário..."
            placeholderTextColor={theme.textSecondary}
            style={styles.commentInput}
          />

          <Pressable
            style={styles.commentButton}
            onPress={onAdd}
          >
            <Text style={styles.actionText}>Comentar</Text>
          </Pressable>
        </>
      ) : (
        <Pressable onPress={onLogin}>
          <Text style={styles.commentText}>
            Entre ou crie uma conta para comentar.
          </Text>
        </Pressable>
      )}
    </View>
  );
}

function Reviews({
  reviews,
  userId,
  onDelete,
}: {
  reviews: RecipeReview[];
  userId?: string;
  onDelete: () => void;
}) {
  const styles = useRecipeStyles();
  const theme = useTheme();

  return (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>Avaliações</Text>

      {reviews.map((review) => (
        <View
          key={review.userId}
          style={styles.commentCard}
        >
          <View style={styles.commentLine}>
            <Text style={styles.commentAuthor}>
              {review.author}
            </Text>

            <View style={{ flexDirection: 'row', gap: 2 }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <AppIcon
                  key={star}
                  name="star"
                  size={14}
                  color={
                    star <= review.rating
                      ? '#DCA52A'
                      : theme.textSecondary
                  }
                />
              ))}
            </View>
          </View>

          {review.comment ? (
            <Text style={styles.commentText}>
              {review.comment}
            </Text>
          ) : (
            <Text style={styles.commentText}>
              Sem comentário.
            </Text>
          )}

          {userId === review.userId ? (
            <Pressable
              accessibilityRole="button"
              onPress={onDelete}
            >
              <Text style={styles.removeReview}>
                Excluir sua avaliação
              </Text>
            </Pressable>
          ) : null}
        </View>
      ))}

      {reviews.length === 0 ? (
        <Text style={styles.commentText}>
          Ainda não há avaliações.
        </Text>
      ) : null}
    </View>
  );
}