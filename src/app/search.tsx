import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { RecipeImage } from '@/components/recipe-image';
import { useAppState } from '@/components/app-state';
import { dietaryTags } from '@/constants/diet-tags';
import { getRecipeMediaUrl, searchRecipes, type RecipeSummary } from '@/services/auth-api';
import { appStyles } from '@/styles/app.styles';

export default function SearchScreen() {
  const { user, personalDataLoading, personalDataError, preferredTags } = useAppState();
  const [ingredient, setIngredient] = useState('');
  const [tagQuery, setTagQuery] = useState('');
  const [time, setTime] = useState('');
  const [difficulty, setDifficulty] = useState('Qualquer');
  const [diet, setDiet] = useState('');
  const [openFilter, setOpenFilter] = useState<'difficulty' | null>(null);
  const [searchResult, setSearchResult] = useState<{ key: string; recipes: RecipeSummary[]; error: string } | null>(null);
  const difficultyOptions = ['Qualquer', 'Fácil', 'Médio', 'Difícil'];
  const queryKey = JSON.stringify([ingredient, time, difficulty, diet, tagQuery, user?.id ?? null, preferredTags]);
  const preferencesUnavailable = Boolean(user && (personalDataLoading || personalDataError));
  const currentSearchResult = searchResult?.key === queryKey ? searchResult : null;
  const filteredRecipes = preferencesUnavailable ? [] : currentSearchResult?.recipes ?? [];
  const error = user && personalDataError ? personalDataError : currentSearchResult?.error ?? '';
  const loading = Boolean(user && personalDataLoading) || (!(user && personalDataError) && !currentSearchResult);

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
      .then((items) => { if (active) setSearchResult({ key: queryKey, recipes: items, error: '' }); })
      .catch((loadError: unknown) => {
        if (active) setSearchResult({
          key: queryKey,
          recipes: [],
          error: loadError instanceof Error ? loadError.message : 'Não foi possível buscar receitas.',
        });
      });
    return () => { active = false; };
  }, [diet, difficulty, ingredient, personalDataError, personalDataLoading, preferredTags, queryKey, tagQuery, time, user]);
  return (
    <View style={appStyles.screen}>
      <SafeAreaView style={appStyles.safeArea} edges={['top']}>
        <ScrollView contentContainerStyle={appStyles.scrollContent}>
          <Text style={appStyles.userName}>Buscar receitas</Text>
          {user && preferredTags.length > 0 ? <Text style={appStyles.filterLabel}>Aplicando preferências do perfil e ingredientes restritos à busca.</Text> : null}
          {user && preferredTags.length === 0 ? <Text style={appStyles.filterLabel}>As receitas com ingredientes restritos no seu perfil serão ocultadas.</Text> : null}
          <View style={appStyles.searchBar}>
            <AppIcon name="search" size={21} color="#77736C" />
            <TextInput value={ingredient} onChangeText={setIngredient} placeholder="Nome, ingrediente ou tag..." placeholderTextColor="#77736C" style={appStyles.searchInput} />
          </View>
          <Text style={appStyles.filterLabel}>TEMPO DE PREPARO</Text>
          <TextInput value={time} onChangeText={(value) => setTime(value.replace(/[^0-9]/g, ''))} keyboardType="numeric" placeholder="Digite o tempo máximo em minutos" placeholderTextColor="#77736C" style={appStyles.filterInput} />
          <Text style={appStyles.filterLabel}>DIFICULDADE</Text>
          <View style={appStyles.dropdownWrapper}><Pressable accessibilityRole="button" accessibilityState={{ expanded: openFilter === 'difficulty' }} style={appStyles.filterButton} onPress={() => setOpenFilter(openFilter === 'difficulty' ? null : 'difficulty')}><Text style={appStyles.filterText}>{difficulty}</Text><View style={appStyles.dropdownArrow}><AppIcon name="chevron-down" size={18} color="#756F65" /></View></Pressable>{openFilter === 'difficulty' && <DropdownOptions options={difficultyOptions} onSelect={(value) => { setDifficulty(value); setOpenFilter(null); }} />}</View>
          <Text style={appStyles.filterLabel}>TIPO DE DIETA</Text>
          <View style={appStyles.tagChoices}>
            {dietaryTags.map((option) => {
              const selected = diet === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => setDiet(selected ? '' : option)}
                  style={[appStyles.tagChoice, selected && appStyles.tagChoiceSelected]}>
                  <Text style={[appStyles.tagChoiceText, selected && appStyles.tagChoiceTextSelected]}>{option}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={appStyles.filterLabel}>OUTRAS TAGS</Text>
          <TextInput
            value={tagQuery}
            onChangeText={setTagQuery}
            placeholder="Digite uma tag (ex.: Sem glúten)"
            placeholderTextColor="#77736C"
            style={appStyles.filterInput}
            autoCapitalize="none"
            returnKeyType="search"
          />
          <View style={appStyles.sectionHeader}>
            <Text style={appStyles.sectionTitle}>{`${filteredRecipes.length} receitas`}</Text>
          </View>
          {loading ? <Text style={appStyles.emptyState}>Aplicando filtros e carregando receitas...</Text> : null}
          {error ? <Text style={appStyles.emptyState}>{error}</Text> : null}
          {filteredRecipes.map((recipe) => (
            <Pressable key={recipe.id} style={[appStyles.smallCard, { width: '100%', marginBottom: 16 }]} onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}>
              <View style={appStyles.smallImage}>
                {recipe.imageUrl ? <RecipeImage uri={getRecipeMediaUrl(recipe.imageUrl)} style={appStyles.smallPhoto} description={`Imagem da receita: ${recipe.title}`} /> : <AppIcon name="chef-hat" size={30} color="#AAA391" />}
              </View>
              <Text style={appStyles.smallTitle}>{recipe.title}</Text>
              <Text style={appStyles.featureMeta}>{recipe.prepTimeMinutes} min • Dificuldade {recipe.difficulty}</Text>
              {recipe.tags.length ? <Text style={appStyles.recipeTags}>{recipe.tags.join(' · ')}</Text> : null}
            </Pressable>
          ))}
          {!loading && !error && filteredRecipes.length === 0 && <Text style={appStyles.emptyState}>Nenhuma receita encontrada com esses filtros.</Text>}
        </ScrollView>
      </SafeAreaView>
      <AppBottomNav />
    </View>
  );
}

function DropdownOptions({ options, onSelect }: { options: string[]; onSelect: (value: string) => void }) {
  return <View style={appStyles.dropdownOptions}>{options.map((option) => <Pressable key={option} style={appStyles.dropdownOption} onPress={() => onSelect(option)}><Text style={appStyles.filterText}>{option}</Text></Pressable>)}</View>;
}
