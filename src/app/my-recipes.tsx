import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AuthHeader, PrimaryButton } from '@/components/auth-ui';
import { useAppState } from '@/components/app-state';
import { useTheme } from '@/hooks/use-theme';
import {
  cloneRecipe,
  deleteRecipe,
  listMyRecipes,
  type UserRecipe,
} from '@/services/auth-api';
import { createUserRecipesStyles } from '@/styles/user-recipes.styles';

export default function MyRecipesScreen() {
  const { user, authLoading } = useAppState();
  const colors = useTheme();
  const styles = createUserRecipesStyles(colors);

  const [recipes, setRecipes] = useState<UserRecipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recipePendingDeletion, setRecipePendingDeletion] =
    useState<UserRecipe | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [cloningId, setCloningId] = useState<string | null>(null);

  const borderWidth = colors.highContrast ? 2 : 1;

  const cardStyle = {
    backgroundColor: colors.backgroundElement,
    borderColor: colors.border,
    borderWidth,
  };

  const secondaryTextStyle = {
    color: colors.textSecondary,
  };

  const actionButtonStyle = {
    backgroundColor: colors.backgroundSelected,
    borderColor: colors.border,
    borderWidth,
  };

  useFocusEffect(
    useCallback(() => {
      if (!user || authLoading) {
        setLoading(false);
        setRecipes([]);
        return;
      }

      let active = true;

      setLoading(true);
      setError('');

      listMyRecipes()
        .then((items) => {
          if (active) setRecipes(items);
        })
        .catch((loadError) => {
          if (active) {
            setError(
              loadError instanceof Error
                ? loadError.message
                : 'Não foi possível carregar suas receitas.',
            );
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });

      return () => {
        active = false;
      };
    }, [authLoading, user]),
  );

  async function confirmDeleteRecipe() {
    if (!recipePendingDeletion || deleting) return;

    setDeleting(true);

    try {
      await deleteRecipe(recipePendingDeletion.id);

      setRecipes((current) =>
        current.filter((recipe) => recipe.id !== recipePendingDeletion.id),
      );

      setRecipePendingDeletion(null);
      setError('');
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : 'Não foi possível excluir a receita.',
      );

      setRecipePendingDeletion(null);
    } finally {
      setDeleting(false);
    }
  }

  async function handleCloneRecipe(recipe: UserRecipe) {
    if (cloningId) return;

    setCloningId(recipe.id);
    setError('');

    try {
      const cloned = await cloneRecipe(recipe.id);

      router.push({
        pathname: '/recipe/[id]',
        params: { id: cloned.id },
      });
    } catch (cloneError) {
      setError(
        cloneError instanceof Error
          ? cloneError.message
          : 'Não foi possível clonar a receita.',
      );
    } finally {
      setCloningId(null);
    }
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <AuthHeader title="Minhas receitas" />

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text
            style={[styles.heading, { color: colors.text }]}
            accessibilityRole="header"
          >
            Receitas criadas por você
          </Text>

          <Text style={[styles.description, secondaryTextStyle]}>
            Suas receitas, ingredientes e etapas em um só lugar.
          </Text>

          {!authLoading && !user ? (
            <Text style={[styles.description, secondaryTextStyle]}>
              Entre ou crie uma conta para cadastrar e gerenciar receitas.
            </Text>
          ) : null}

          {loading ? (
            <Text
              style={[styles.emptyText, { color: colors.textSecondary }]}
              accessibilityRole="text"
              accessibilityLiveRegion="polite"
            >
              Carregando receitas...
            </Text>
          ) : null}

          {error ? (
            <Text
              accessibilityRole="alert"
              style={[
                styles.message,
                {
                  color: colors.text,
                  backgroundColor: colors.backgroundElement,
                  borderColor: colors.border,
                  borderWidth,
                },
              ]}
            >
              {error}
            </Text>
          ) : null}

          {user && !loading && !error && recipes.length === 0 ? (
            <View style={[styles.empty, cardStyle]}>
              <Text style={[styles.emptyText, { color: colors.text }]}>
                Você ainda não criou receitas.
              </Text>
            </View>
          ) : null}

          {recipes.map((recipe) => (
            <View key={recipe.id} style={[styles.recipeRow, cardStyle]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Abrir receita ${recipe.title}`}
                onPress={() =>
                  router.push({
                    pathname: '/recipe/[id]',
                    params: { id: recipe.id },
                  })
                }
              >
                <Text
                  style={[styles.recipeTitle, { color: colors.text }]}
                  accessibilityRole="header"
                >
                  {recipe.title}
                </Text>

                <Text
                  style={[styles.recipeDescription, secondaryTextStyle]}
                >
                  {recipe.description}
                </Text>

                <Text style={[styles.recipeMeta, secondaryTextStyle]}>
                  {recipe.prepTimeMinutes} min · {recipe.difficulty} ·{' '}
                  {recipe.servings} porções
                </Text>

                {recipe.media.length ? (
                  <Text
                    style={[styles.recipeDescription, secondaryTextStyle]}
                  >
                    Mídia:{' '}
                    {recipe.media
                      .map((item) =>
                        item.type === 'image'
                          ? 'imagem'
                          : item.type === 'audio'
                            ? 'áudio'
                            : 'vídeo',
                      )
                      .join(', ')}
                  </Text>
                ) : null}
              </Pressable>

              <View style={styles.recipeActions}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Clonar receita ${recipe.title}`}
                  accessibilityState={{
                    disabled: cloningId === recipe.id,
                    busy: cloningId === recipe.id,
                  }}
                  disabled={cloningId === recipe.id}
                  onPress={() => void handleCloneRecipe(recipe)}
                  style={[styles.editRecipeButton, actionButtonStyle]}
                >
                  <Text style={[styles.recipeActionText, { color: colors.text }]}>
                    {cloningId === recipe.id ? 'Clonando...' : 'Clonar'}
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Editar receita ${recipe.title}`}
                  onPress={() =>
                    router.push({
                      pathname: '/recipe-create',
                      params: { editId: recipe.id },
                    })
                  }
                  style={[styles.editRecipeButton, actionButtonStyle]}
                >
                  <Text style={[styles.recipeActionText, { color: colors.text }]}>
                    Editar
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Excluir receita ${recipe.title}`}
                  onPress={() => setRecipePendingDeletion(recipe)}
                  style={[
                    styles.deleteRecipeButton,
                    {
                      backgroundColor: colors.backgroundElement,
                      borderColor: colors.border,
                      borderWidth,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.deleteRecipeText,
                      { color: colors.text },
                    ]}
                  >
                    Excluir
                  </Text>
                </Pressable>
              </View>
            </View>
          ))}

          {user ? (
            <PrimaryButton
              label="CRIAR NOVA RECEITA"
              onPress={() => router.push('/recipe-create')}
            />
          ) : !authLoading ? (
            <PrimaryButton
              label="ENTRAR"
              onPress={() => router.replace('/login')}
            />
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <Modal
        visible={Boolean(recipePendingDeletion)}
        transparent
        animationType="fade"
        onRequestClose={() => setRecipePendingDeletion(null)}
      >
        <View
          style={[
            styles.modalBackdrop,
            { backgroundColor: 'rgba(0, 0, 0, 0.65)' },
          ]}
        >
          <View
            style={[
              styles.deleteDialog,
              {
                backgroundColor: colors.backgroundElement,
                borderColor: colors.border,
                borderWidth,
              },
            ]}
          >
            <Text
              style={[styles.deleteTitle, { color: colors.text }]}
              accessibilityRole="header"
            >
              Excluir receita?
            </Text>

            <Text
              style={[
                styles.deleteDescription,
                { color: colors.textSecondary },
              ]}
            >
              {recipePendingDeletion?.title} e seus anexos serão removidos.
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                accessibilityRole="button"
                disabled={deleting}
                onPress={() => setRecipePendingDeletion(null)}
                style={[
                  styles.cancelButton,
                  {
                    backgroundColor: colors.backgroundSelected,
                    borderColor: colors.border,
                    borderWidth,
                  },
                ]}
              >
                <Text style={[styles.cancelText, { color: colors.text }]}>
                  Cancelar
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: deleting, busy: deleting }}
                disabled={deleting}
                onPress={() => void confirmDeleteRecipe()}
                style={[
                  styles.confirmDeleteButton,
                  deleting && styles.disabledButton,
                  {
                    backgroundColor: colors.primary,
                    borderColor: colors.border,
                    borderWidth,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.confirmDeleteText,
                    { color: colors.buttonText },
                  ]}
                >
                  {deleting ? 'Excluindo...' : 'Excluir'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <AppBottomNav />
    </View>
  );
}