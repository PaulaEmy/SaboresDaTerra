import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { getRecipeHistory, type RecipeActivity } from '@/services/auth-api';
import { appStyles } from '@/styles/app.styles';

const actionLabels: Record<RecipeActivity['action'], string> = {
  view: 'Visualizou',
  edit: 'Editou',
  clone: 'Clonou',
};

export default function HistoryScreen() {
  const { user } = useAppState();
  const [history, setHistory] = useState<RecipeActivity[]>([]);
  const [loading, setLoading] = useState(Boolean(user));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      return;
    }
    let active = true;
    getRecipeHistory()
      .then((items) => {
        if (active) setHistory(items);
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Não foi possível carregar o histórico.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [user]);

  return (
    <View style={appStyles.screen}>
      <SafeAreaView style={appStyles.safeArea} edges={['top']}>
        <ScrollView contentContainerStyle={appStyles.scrollContent}>
          <Text style={appStyles.userName}>Histórico de atividades</Text>
          {!user ? (
            <Pressable style={appStyles.visitorCard} onPress={() => router.push('/login')}>
              <View style={appStyles.visitorIcon}><AppIcon name="user" size={20} color="#28551D" /></View>
              <View style={appStyles.visitorCopy}>
                <Text style={appStyles.visitorTitle}>Entre para ver seu histórico</Text>
                <Text style={appStyles.visitorDescription}>Acompanhe visualizações, edições e receitas clonadas.</Text>
              </View>
              <AppIcon name="chevron-right" size={19} color="#28551D" />
            </Pressable>
          ) : null}
          {loading && user ? <Text style={appStyles.emptyState}>Carregando histórico...</Text> : null}
          {error ? <Text accessibilityRole="alert" style={appStyles.emptyState}>{error}</Text> : null}
          {user ? history.map((item) => (
            <Pressable
              key={item.id}
              style={appStyles.offlineRecipeCard}
              onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: item.recipeId } })}>
              <Text style={appStyles.smallTitle}>{item.title}</Text>
              <Text style={appStyles.featureMeta}>
                {actionLabels[item.action]} · {new Date(item.occurredAt).toLocaleString('pt-BR')}
              </Text>
            </Pressable>
          )) : null}
          {user && !loading && !error && history.length === 0 ? (
            <Text style={appStyles.emptyState}>Nenhuma atividade registrada ainda.</Text>
          ) : null}
        </ScrollView>
      </SafeAreaView>
      <AppBottomNav />
    </View>
  );
}
