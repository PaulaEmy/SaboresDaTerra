import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { getAuthenticatedMediaSource, getKitchenState, getRecipe, type Recipe, type TestedRecipe } from '@/services/auth-api';
import { appStyles } from '@/styles/app.styles';

type KitchenTestedRecipe = Recipe & { test: TestedRecipe; photoSource?: { uri: string; headers: Record<string, string> } };

export default function KitchenScreen() {
  const { user } = useAppState();
  const [wishlist, setWishlist] = useState<Recipe[]>([]);
  const [tested, setTested] = useState<KitchenTestedRecipe[]>([]);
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
          Promise.all(state.testedRecipes.map(async (test): Promise<KitchenTestedRecipe | null> => {
            const [recipe, photoSource] = await Promise.all([
              getRecipe(test.recipeId, user.id).catch(() => null),
              test.photoUrl ? getAuthenticatedMediaSource(test.photoUrl).catch(() => null) : Promise.resolve(null),
            ]);
            return recipe ? { ...recipe, test, photoSource: photoSource ?? undefined } : null;
          })),
        ]);
        if (!active) return;
        setWishlist(wishlistRecipes.filter((recipe): recipe is Recipe => Boolean(recipe)));
        setTested(testedRecipes.filter((recipe): recipe is KitchenTestedRecipe => recipe !== null));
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
        <ScrollView contentContainerStyle={appStyles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={appStyles.kitchenEyebrow}>SEU CADERNO CULINÁRIO</Text>
          <Text style={appStyles.kitchenTitle}>Minha cozinha</Text>
          <Text style={appStyles.kitchenDescription}>Um espaço para guardar descobertas, testes e pequenas adaptações.</Text>
          {!user ? (
            <>
              <View style={appStyles.kitchenGuestHero}>
                <View style={appStyles.kitchenGuestIcon}><AppIcon name="chef-hat" size={26} color="#FCFAF5" /></View>
                <Text style={appStyles.kitchenGuestTitle}>Sua cozinha começa com uma ideia.</Text>
                <Text style={appStyles.kitchenGuestText}>Crie sua conta para guardar receitas que quer experimentar, registrar seus testes e anotar seus próprios segredos.</Text>
                <View style={appStyles.kitchenGuestActions}>
                  <Pressable style={appStyles.kitchenGuestPrimary} onPress={() => router.push('/signup')}>
                    <Text style={appStyles.kitchenGuestButtonText}>CRIAR CONTA</Text>
                  </Pressable>
                  <Pressable style={appStyles.kitchenGuestSecondary} onPress={() => router.push('/login')}>
                    <Text style={appStyles.kitchenGuestButtonText}>JÁ TENHO CONTA</Text>
                  </Pressable>
                </View>
              </View>
              <View style={appStyles.kitchenSectionHeading}>
                <Text style={appStyles.kitchenSectionLabel}>Feita para você</Text>
              </View>
              <View style={appStyles.kitchenBenefits}>
                <KitchenBenefit icon="bookmark" title="Guarde para depois" description="Monte sua lista de receitas que quer provar." />
                <KitchenBenefit icon="check" title="Registre seus testes" description="Anote o resultado e como ficou cada prato." />
                <KitchenBenefit icon="user" title="Do seu jeito" description="Salve notas e ajustes só seus." />
              </View>
            </>
          ) : null}
          {loading && user ? <Text style={appStyles.emptyState}>Carregando sua cozinha...</Text> : null}
          {error ? <Text accessibilityRole="alert" style={appStyles.emptyState}>{error}</Text> : null}
          {user ? (
            <>
              <View style={appStyles.kitchenStats}>
                <KitchenStat value={wishlist.length} label="Quero provar" />
                <KitchenStat value={tested.length} label="Já testei" />
                <KitchenStat value={privateNotes.length} label="Minhas notas" />
              </View>
              <View style={appStyles.kitchenSectionHeading}>
                <Text style={appStyles.kitchenSectionLabel}>Lista de desejos</Text>
                <Text style={appStyles.kitchenSectionCount}>{wishlist.length} {wishlist.length === 1 ? 'receita' : 'receitas'}</Text>
              </View>
              {wishlist.map((recipe) => (
                <KitchenRecipeCard key={recipe.id} icon="bookmark" title={recipe.title} meta={`${recipe.prepTimeMinutes} min · ${recipe.difficulty}`} onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })} />
              ))}
              {wishlist.length === 0 && !loading ? (
                <KitchenEmpty title="Sua lista está pronta para começar" description="Encontre uma receita que desperte sua curiosidade e guarde para depois." onPress={() => router.push('/search')} />
              ) : null}

              <View style={appStyles.kitchenSectionHeading}>
                <Text style={appStyles.kitchenSectionLabel}>Receitas já testadas</Text>
                <Text style={appStyles.kitchenSectionCount}>{tested.length} {tested.length === 1 ? 'teste' : 'testes'}</Text>
              </View>
              {tested.map((recipe) => (
                <KitchenRecipeCard key={recipe.id} icon="check" title={recipe.title} meta={`${recipe.test.testedAt} · ${recipe.test.satisfied ? 'Ficou uma delícia' : 'Quero ajustar'}`} photoSource={recipe.photoSource} onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })} />
              ))}
              {tested.length === 0 && !loading ? (
                <KitchenEmpty title="Suas experiências ficam aqui" description="Marque uma receita como testada para registrar como ela ficou." onPress={() => router.push('/search')} />
              ) : null}

              <View style={appStyles.kitchenSectionHeading}>
                <Text style={appStyles.kitchenSectionLabel}>Notas privadas</Text>
                <Text style={appStyles.kitchenSectionCount}>{privateNotes.length} {privateNotes.length === 1 ? 'nota' : 'notas'}</Text>
              </View>
              {privateNotes.map((item) => (
                <KitchenRecipeCard key={item.recipeId} icon="user" title="Nota da receita" meta={item.note} onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: item.recipeId } })} />
              ))}
              {privateNotes.length === 0 && !loading ? (
                <KitchenEmpty title="Seu toque especial, só seu" description="Adicione uma nota privada na página de qualquer receita para guardar suas adaptações." onPress={() => router.push('/search')} />
              ) : null}
            </>
          ) : null}
        </ScrollView>
      </SafeAreaView>
      <AppBottomNav />
    </View>
  );
}

function KitchenStat({ value, label }: { value: number; label: string }) {
  return (
    <View style={appStyles.kitchenStat}>
      <Text style={appStyles.kitchenStatValue}>{value}</Text>
      <Text style={appStyles.kitchenStatLabel}>{label}</Text>
    </View>
  );
}

function KitchenBenefit({ icon, title, description }: { icon: 'bookmark' | 'check' | 'user'; title: string; description: string }) {
  return (
    <View style={appStyles.kitchenBenefit}>
      <View style={appStyles.kitchenBenefitIcon}><AppIcon name={icon} size={19} color="#28551D" /></View>
      <View style={appStyles.kitchenBenefitCopy}>
        <Text style={appStyles.kitchenBenefitTitle}>{title}</Text>
        <Text style={appStyles.kitchenBenefitText}>{description}</Text>
      </View>
    </View>
  );
}

function KitchenRecipeCard({ icon, title, meta, photoSource, onPress }: { icon: 'bookmark' | 'check' | 'user'; title: string; meta: string; photoSource?: { uri: string; headers: Record<string, string> }; onPress: () => void }) {
  return (
    <Pressable style={appStyles.kitchenRecipeCard} onPress={onPress}>
      {photoSource
        ? <Image accessibilityLabel="Foto privada do resultado do teste" source={photoSource} style={appStyles.kitchenRecipeImage} />
        : <View style={appStyles.kitchenRecipeIcon}><AppIcon name={icon} size={19} color="#28551D" /></View>}
      <View style={appStyles.kitchenRecipeCopy}>
        <Text style={appStyles.kitchenRecipeTitle}>{title}</Text>
        <Text style={appStyles.kitchenRecipeMeta} numberOfLines={2}>{meta}</Text>
      </View>
      <AppIcon name="chevron-right" size={19} color="#77796F" />
    </Pressable>
  );
}

function KitchenEmpty({ title, description, onPress }: { title: string; description: string; onPress: () => void }) {
  return (
    <Pressable style={appStyles.kitchenEmpty} onPress={onPress}>
      <AppIcon name="chef-hat" size={22} color="#28551D" />
      <Text style={appStyles.kitchenEmptyTitle}>{title}</Text>
      <Text style={appStyles.kitchenEmptyText}>{description}</Text>
    </Pressable>
  );
}
