
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { useTheme } from '@/hooks/use-theme';
import { getRecipeHistory, type RecipeActivity } from '@/services/auth-api';
import { historyStyles as styles } from '@/styles/history.styles';

const actionLabels: Record<RecipeActivity['action'], string> = {
  view: 'Visualizou',
  edit: 'Editou',
  clone: 'Clonou',
};

const actionShortLabels: Record<RecipeActivity['action'], string> = {
  view: 'VIU',
  edit: 'EDITOU',
  clone: 'CLONOU',
};

type HistoryLoadState = {
  userId: string;
  items: RecipeActivity[];
  error: string;
};

export default function HistoryScreen() {
  const { user } = useAppState();
  const colors = useTheme();

  const borderWidth = colors.highContrast ? 2 : 1;

  const themedCard = {
    backgroundColor: colors.backgroundElement,
    borderColor: colors.border,
    borderWidth,
  };

  const themedText = {
    color: colors.text,
  };

  const themedSecondaryText = {
    color: colors.textSecondary,
  };

  const [historyState, setHistoryState] =
    useState<HistoryLoadState | null>(null);

  useEffect(() => {
    if (!user) return undefined;

    let active = true;

    getRecipeHistory()
      .then((items) => {
        if (active) {
          setHistoryState({
            userId: user.id,
            items,
            error: '',
          });
        }
      })
      .catch((loadError: unknown) => {
        if (active) {
          setHistoryState({
            userId: user.id,
            items: [],
            error:
              loadError instanceof Error
                ? loadError.message
                : 'Não foi possível carregar o histórico.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [user]);

  const currentHistoryState =
    user && historyState?.userId === user.id
      ? historyState
      : null;

  const history = currentHistoryState?.items ?? [];

  const loading = Boolean(user && !currentHistoryState);

  const error = currentHistoryState?.error ?? '';

  const counts = history.reduce<
    Record<RecipeActivity['action'], number>
  >(
    (result, item) => {
      result[item.action] += 1;
      return result;
    },
    {
      view: 0,
      edit: 0,
      clone: 0,
    },
  );

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <SafeAreaView
        style={[
          styles.safeArea,
          {
            backgroundColor: colors.background,
          },
        ]}
        edges={['top']}
      >
        <ScrollView
          contentContainerStyle={[
            styles.content,
            {
              backgroundColor: colors.background,
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Cabeçalho */}
          <View
            style={[
              styles.hero,
              {
                backgroundColor: colors.highContrast
                  ? colors.backgroundElement
                  : '#244A36',
                borderColor: colors.border,
                borderWidth: colors.highContrast ? 2 : 0,
              },
            ]}
          >
            <Text
              style={[
                styles.eyebrow,
                {
                  color: colors.highContrast
                    ? colors.text
                    : '#E8B08F',
                },
              ]}
            >
              MINHA COZINHA
            </Text>

            <Text
              style={[
                styles.title,
                {
                  color: colors.highContrast
                    ? colors.text
                    : '#FCFAF5',
                },
              ]}
            >
              Seu caminho na cozinha
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  color: colors.highContrast
                    ? colors.textSecondary
                    : 'rgba(252,250,245,0.78)',
                },
              ]}
            >
              Receitas que você explorou, adaptou e guardou na memória.
            </Text>
          </View>

          {/* Usuário não autenticado */}
          {!user ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Entrar para visualizar o histórico"
              accessibilityHint="Abre a tela de login"
              style={({ pressed }) => [
                styles.guestCard,
                themedCard,
                pressed && { opacity: 0.7 },
              ]}
              onPress={() => router.push('/login')}
            >
              <View
                style={[
                  styles.guestIcon,
                  {
                    backgroundColor: colors.backgroundSelected,
                    borderColor: colors.border,
                    borderWidth,
                  },
                ]}
              >
                <AppIcon
                  name="user"
                  size={20}
                  color={colors.primary}
                />
              </View>

              <View style={styles.guestCopy}>
                <Text
                  style={[
                    styles.guestTitle,
                    themedText,
                  ]}
                >
                  Entre para ver seu histórico
                </Text>

                <Text
                  style={[
                    styles.guestDescription,
                    themedSecondaryText,
                  ]}
                >
                  Suas visualizações, edições e receitas clonadas ficam
                  reunidas aqui.
                </Text>
              </View>

              <AppIcon
                name="chevron-right"
                size={19}
                color={colors.textSecondary}
              />
            </Pressable>
          ) : null}

          {/* Estatísticas e atividades */}
          {user && !loading && !error && history.length > 0 ? (
            <>
              <View style={styles.statsRow}>
                <View style={[styles.statCard, themedCard]}>
                  <Text
                    style={[
                      styles.statCount,
                      { color: colors.primary },
                    ]}
                  >
                    {history.length}
                  </Text>

                  <Text
                    style={[
                      styles.statLabel,
                      themedSecondaryText,
                    ]}
                  >
                    atividades
                  </Text>
                </View>

                <View style={[styles.statCard, themedCard]}>
                  <Text
                    style={[
                      styles.statCount,
                      { color: colors.primary },
                    ]}
                  >
                    {counts.view}
                  </Text>

                  <Text
                    style={[
                      styles.statLabel,
                      themedSecondaryText,
                    ]}
                  >
                    receitas vistas
                  </Text>
                </View>

                <View style={[styles.statCard, themedCard]}>
                  <Text
                    style={[
                      styles.statCount,
                      { color: colors.primary },
                    ]}
                  >
                    {counts.clone + counts.edit}
                  </Text>

                  <Text
                    style={[
                      styles.statLabel,
                      themedSecondaryText,
                    ]}
                  >
                    adaptações
                  </Text>
                </View>
              </View>

              <View style={styles.sectionHeading}>
                <Text
                  style={[
                    styles.sectionTitle,
                    themedText,
                  ]}
                >
                  Atividades recentes
                </Text>

                <Text
                  style={[
                    styles.sectionCount,
                    themedSecondaryText,
                  ]}
                >
                  {history.length}{' '}
                  {history.length === 1
                    ? 'registro'
                    : 'registros'}
                </Text>
              </View>

              <View
                style={[
                  styles.timeline,
                  {
                    backgroundColor: colors.backgroundElement,
                    borderColor: colors.border,
                    borderWidth,
                  },
                ]}
              >
                {history.map((item, index) => (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${actionLabels[item.action]} a receita ${item.title}`}
                    accessibilityHint="Abre os detalhes da receita"
                    style={({ pressed }) => [
                      styles.timelineRow,
                      index === history.length - 1 &&
                        styles.timelineRowLast,
                      {
                        backgroundColor: colors.backgroundElement,
                        borderColor: colors.border,
                        borderBottomWidth:
                          index === history.length - 1
                            ? 0
                            : borderWidth,
                      },
                      pressed && { opacity: 0.7 },
                    ]}
                    onPress={() =>
                      router.push({
                        pathname: '/recipe/[id]',
                        params: {
                          id: item.recipeId,
                        },
                      })
                    }
                  >
                    <View
                      style={[
                        styles.activityMarker,
                        {
                          backgroundColor: colors.primary,
                          borderColor: colors.border,
                          borderWidth: colors.highContrast
                            ? 2
                            : 0,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.activityMarkerText,
                          {
                            color: colors.buttonText,
                          },
                        ]}
                      >
                        {actionShortLabels[item.action]}
                      </Text>
                    </View>

                    <View style={styles.activityCopy}>
                      <Text
                        numberOfLines={2}
                        style={[
                          styles.recipeTitle,
                          themedText,
                        ]}
                      >
                        {item.title}
                      </Text>

                      <Text
                        style={[
                          styles.activityLabel,
                          themedSecondaryText,
                        ]}
                      >
                        {actionLabels[item.action]} esta receita
                      </Text>

                      <Text
                        style={[
                          styles.timestamp,
                          themedSecondaryText,
                        ]}
                      >
                        {new Date(item.occurredAt).toLocaleString(
                          'pt-BR',
                          {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          },
                        )}
                      </Text>
                    </View>

                    <AppIcon
                      name="chevron-right"
                      size={18}
                      color={colors.textSecondary}
                    />
                  </Pressable>
                ))}
              </View>
            </>
          ) : null}

          {/* Carregamento */}
          {loading && user ? (
            <View style={[styles.stateCard, themedCard]}>
              <Text
                style={[
                  styles.stateTitle,
                  themedText,
                ]}
              >
                Carregando seu histórico...
              </Text>

              <Text
                style={[
                  styles.stateDescription,
                  themedSecondaryText,
                ]}
              >
                Só um instante enquanto buscamos suas atividades.
              </Text>
            </View>
          ) : null}

          {/* Erro */}
          {error ? (
            <View style={[styles.stateCard, themedCard]}>
              <Text
                accessibilityRole="alert"
                style={[
                  styles.errorTitle,
                  { color: colors.primary },
                ]}
              >
                Não foi possível carregar
              </Text>

              <Text
                accessibilityRole="alert"
                style={[
                  styles.stateDescription,
                  themedSecondaryText,
                ]}
              >
                {error}
              </Text>
            </View>
          ) : null}

          {/* Histórico vazio */}
          {user &&
          !loading &&
          !error &&
          history.length === 0 ? (
            <View style={[styles.stateCard, themedCard]}>
              <View
                style={[
                  styles.emptyIcon,
                  {
                    backgroundColor: colors.backgroundSelected,
                    borderColor: colors.border,
                    borderWidth,
                  },
                ]}
              >
                <AppIcon
                  name="chef-hat"
                  size={23}
                  color={colors.primary}
                />
              </View>

              <Text
                style={[
                  styles.stateTitle,
                  themedText,
                ]}
              >
                Sua jornada começa com uma receita
              </Text>

              <Text
                style={[
                  styles.stateDescription,
                  themedSecondaryText,
                ]}
              >
                Quando você visualizar, editar ou clonar receitas,
                suas atividades aparecerão aqui.
              </Text>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Explorar receitas"
                accessibilityHint="Abre a busca de receitas"
                onPress={() => router.push('/search')}
                style={({ pressed }) => [
                  styles.exploreButton,
                  {
                    backgroundColor: colors.primary,
                    borderColor: colors.border,
                    borderWidth,
                  },
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Text
                  style={[
                    styles.exploreButtonText,
                    {
                      color: colors.buttonText,
                    },
                  ]}
                >
                  Explorar receitas
                </Text>
              </Pressable>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <AppBottomNav />
    </View>
  );
}
