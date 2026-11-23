import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { getKitchenState, getRecipe, type Recipe, type TestedRecipe } from '@/services/auth-api';
import { appStyles } from '@/styles/app.styles';

export default function KitchenScreen() {
  const { user } = useAppState();
  const [wishlist, setWishlist] = useState<Recipe[]>([]);
  const [tested, setTested] = useState<(Recipe & { test: TestedRecipe })[]>([]);
  const [privateNotes, setPrivateNotes] = useState<{ recipeId: string; note: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      return;
    }
    let active = true;
    getKitchenState()
      .then(async (state) => {
        const [wishlistRecipes, testedRecipes] = await Promise.all([
          Promise.all(state.wishlistRecipeIds.map((recipeId) => getRecipe(recipeId, user.id).catch(() => null))),
          Promise.all(state.testedRecipes.map(async (test) => {
            const recipe = await getRecipe(test.recipeId, user.id).catch(() => null);
            return recipe ? { ...recipe, test } : null;
          })),
        ]);
        if (!active) return;
        setWishlist(wishlistRecipes.filter((recipe): recipe is Recipe => Boolean(recipe)));
        setTested(testedRecipes.filter((recipe): recipe is Recipe & { test: TestedRecipe } => Boolean(recipe)));
        setPrivateNotes(state.privateNotes);
        setError('');
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Não foi possível carregar sua cozinha.');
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
          <Text style={appStyles.userName}>Minha cozinha</Text>
          {!user ? (
            <Pressable style={appStyles.visitorCard} onPress={() => router.push('/login')}>
              <View style={appStyles.visitorIcon}><AppIcon name="user" size={20} color="#28551D" /></View>
              <View style={appStyles.visitorCopy}>
                <Text style={appStyles.visitorTitle}>Entre para registrar sua cozinha</Text>
                <Text style={appStyles.visitorDescription}>Acompanhe receitas desejadas, testes e notas privadas.</Text>
              </View>
              <AppIcon name="chevron-right" size={19} color="#28551D" />
            </Pressable>
          ) : null}
          {loading && user ? <Text style={appStyles.emptyState}>Carregando sua cozinha...</Text> : null}
          {error ? <Text accessibilityRole="alert" style={appStyles.emptyState}>{error}</Text> : null}
          {user ? (
            <>
              <Text style={appStyles.sectionTitle}>Lista de desejos</Text>
              {wishlist.map((recipe) => (
                <Pressable key={recipe.id} style={appStyles.offlineRecipeCard} onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}>
                  <Text style={appStyles.smallTitle}>{recipe.title}</Text>
                  <Text style={appStyles.featureMeta}>{recipe.prepTimeMinutes} min · {recipe.difficulty}</Text>
                </Pressable>
              ))}
              {wishlist.length === 0 && !loading ? <Text style={appStyles.emptyState}>Nenhuma receita na lista de desejos.</Text> : null}

              <Text style={appStyles.sectionTitle}>Receitas já testadas</Text>
              {tested.map((recipe) => (
                <Pressable key={recipe.id} style={appStyles.offlineRecipeCard} onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}>
                  <Text style={appStyles.smallTitle}>{recipe.title}</Text>
                  <Text style={appStyles.featureMeta}>{recipe.test.testedAt} · {recipe.test.satisfied ? 'Resultado satisfatório' : 'Precisa de ajustes'}</Text>
                </Pressable>
              ))}
              {tested.length === 0 && !loading ? <Text style={appStyles.emptyState}>Nenhum teste registrado.</Text> : null}

              <Text style={appStyles.sectionTitle}>Notas privadas</Text>
              {privateNotes.map((item) => (
                <Pressable key={item.recipeId} style={appStyles.offlineRecipeCard} onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: item.recipeId } })}>
                  <Text style={appStyles.smallTitle}>Nota da receita</Text>
                  <Text style={appStyles.featureMeta}>{item.note}</Text>
                </Pressable>
              ))}
              {privateNotes.length === 0 && !loading ? <Text style={appStyles.emptyState}>Nenhuma nota privada cadastrada.</Text> : null}
            </>
          ) : null}
        </ScrollView>
      </SafeAreaView>
      <AppBottomNav />
    </View>
  );
}
