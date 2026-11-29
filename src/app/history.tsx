import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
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
  const [historyState, setHistoryState] = useState<HistoryLoadState | null>(null);

  useEffect(() => {
    if (!user) return undefined;
    let active = true;
    getRecipeHistory()
      .then((items) => {
        if (active) setHistoryState({ userId: user.id, items, error: '' });
      })
      .catch((loadError: unknown) => {
        if (active) {
          setHistoryState({
            userId: user.id,
            items: [],
            error: loadError instanceof Error ? loadError.message : 'Não foi possível carregar o histórico.',
          });
        }
      });
    return () => { active = false; };
  }, [user]);

  const currentHistoryState = user && historyState?.userId === user.id ? historyState : null;
  const history = currentHistoryState?.items ?? [];
  const loading = Boolean(user && !currentHistoryState);
  const error = currentHistoryState?.error ?? '';

  const counts = history.reduce<Record<RecipeActivity['action'], number>>(
    (result, item) => {
      result[item.action] += 1;
      return result;
    },
    { view: 0, edit: 0, clone: 0 },
  );

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.hero}>
            <Text style={styles.eyebrow}>MINHA COZINHA</Text>
            <Text style={styles.title}>Seu caminho na cozinha</Text>
            <Text style={styles.subtitle}>Receitas que você explorou, adaptou e guardou na memória.</Text>
          </View>

          {!user ? (
            <Pressable style={styles.guestCard} onPress={() => router.push('/login')}>
              <View style={styles.guestIcon}><AppIcon name="user" size={20} color="#28551D" /></View>
              <View style={styles.guestCopy}>
                <Text style={styles.guestTitle}>Entre para ver seu histórico</Text>
                <Text style={styles.guestDescription}>Suas visualizações, edições e receitas clonadas ficam reunidas aqui.</Text>
              </View>
              <AppIcon name="chevron-right" size={19} color="#28551D" />
            </Pressable>
          ) : null}

          {user && !loading && !error && history.length > 0 ? (
            <>
              <View style={styles.statsRow}>
                <View style={styles.statCard}>
                  <Text style={styles.statCount}>{history.length}</Text>
                  <Text style={styles.statLabel}>atividades</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statCount}>{counts.view}</Text>
                  <Text style={styles.statLabel}>receitas vistas</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statCount}>{counts.clone + counts.edit}</Text>
                  <Text style={styles.statLabel}>adaptações</Text>
                </View>
              </View>
              <View style={styles.sectionHeading}>
                <Text style={styles.sectionTitle}>Atividades recentes</Text>
                <Text style={styles.sectionCount}>{history.length} {history.length === 1 ? 'registro' : 'registros'}</Text>
              </View>
              <View style={styles.timeline}>
                {history.map((item, index) => (
                  <Pressable
                    key={item.id}
                    style={[styles.timelineRow, index === history.length - 1 && styles.timelineRowLast]}
                    onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: item.recipeId } })}>
                    <View style={[styles.activityMarker, styles[`activityMarker_${item.action}`]]}>
                      <Text style={[styles.activityMarkerText, styles[`activityMarkerText_${item.action}`]]}>
                        {actionShortLabels[item.action]}
                      </Text>
                    </View>
                    <View style={styles.activityCopy}>
                      <Text numberOfLines={2} style={styles.recipeTitle}>{item.title}</Text>
                      <Text style={styles.activityLabel}>{actionLabels[item.action]} esta receita</Text>
                      <Text style={styles.timestamp}>
                        {new Date(item.occurredAt).toLocaleString('pt-BR', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Text>
                    </View>
                    <AppIcon name="chevron-right" size={18} color="#938D81" />
                  </Pressable>
                ))}
              </View>
            </>
          ) : null}

          {loading && user ? (
            <View style={styles.stateCard}>
              <Text style={styles.stateTitle}>Carregando seu histórico...</Text>
              <Text style={styles.stateDescription}>Só um instante enquanto buscamos suas atividades.</Text>
            </View>
          ) : null}
          {error ? (
            <View style={styles.stateCard}>
              <Text accessibilityRole="alert" style={styles.errorTitle}>Não foi possível carregar</Text>
              <Text accessibilityRole="alert" style={styles.stateDescription}>{error}</Text>
            </View>
          ) : null}
          {user && !loading && !error && history.length === 0 ? (
            <View style={styles.stateCard}>
              <View style={styles.emptyIcon}><AppIcon name="chef-hat" size={23} color="#28551D" /></View>
              <Text style={styles.stateTitle}>Sua jornada começa com uma receita</Text>
              <Text style={styles.stateDescription}>Quando você visualizar, editar ou clonar receitas, suas atividades aparecerão aqui.</Text>
              <Pressable accessibilityRole="button" onPress={() => router.push('/search')} style={styles.exploreButton}>
                <Text style={styles.exploreButtonText}>Explorar receitas</Text>
              </Pressable>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>
      <AppBottomNav />
    </View>
  );
}
