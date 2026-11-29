import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, Share, Text, TextInput, View } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { dietaryTags } from '@/constants/diet-tags';
import { brazilianRegions, type BrazilianRegion } from '@/constants/seasonality';
import { exportMyRecipes, importMyRecipes } from '@/services/auth-api';
import { parseRecipeImport } from '@/services/recipe-import';
import { recipeImportCsvTemplate, recipeImportJsonTemplate } from '@/services/recipe-import-templates';
import { profileStyles as styles } from '@/styles/profile.styles';

const menuItems = [
  { label: 'Minhas receitas', path: '/my-recipes' as const },
  { label: 'Salvas', path: '/favorites' as const },
  { label: 'Receitas offline', path: '/offline' as const },
  { label: 'Minha cozinha', path: '/kitchen' as const },
  { label: 'Histórico de atividades', path: '/history' as const },
];

export default function ProfileScreen() {
  const { user, authError, hiddenIngredients, preferredTags, region, personalDataError, personalDataLoading, setHiddenIngredients, setPreferredRegion, setPreferredTags, signOut } = useAppState();
  const [ingredientInput, setIngredientInput] = useState('');
  const [restrictionError, setRestrictionError] = useState('');
  const [preferenceError, setPreferenceError] = useState('');
  const [exportError, setExportError] = useState('');
  const [importError, setImportError] = useState('');
  const [importMessage, setImportMessage] = useState('');
  const [importing, setImporting] = useState(false);
  const [templateError, setTemplateError] = useState('');
  const [templateMessage, setTemplateMessage] = useState('');
  const [templateBusy, setTemplateBusy] = useState(false);
  const [templatePickerVisible, setTemplatePickerVisible] = useState(false);
  const templateBusyRef = useRef(false);
  const [regionError, setRegionError] = useState('');
  const [savingRestrictions, setSavingRestrictions] = useState(false);
  const [savingPreferences, setSavingPreferences] = useState(false);

  async function handleSignOut() {
    await signOut();
    router.replace('/');
  }

  const displayName = user?.name ?? 'Visitante';

  async function updateRestrictions(ingredients: string[]) {
    setSavingRestrictions(true);
    setRestrictionError('');
    try {
      await setHiddenIngredients(ingredients);
    } catch (error) {
      setRestrictionError(error instanceof Error ? error.message : 'Não foi possível salvar as restrições.');
      return;
    } finally {
      setSavingRestrictions(false);
    }
  }

  function addRestriction() {
    const ingredient = ingredientInput.trim();
    if (personalDataError) return;
    if (!ingredient || hiddenIngredients.some((item) => item.toLocaleLowerCase() === ingredient.toLocaleLowerCase())) return;
    if (hiddenIngredients.length >= 50) {
      setRestrictionError('Você pode esconder até 50 ingredientes.');
      return;
    }
    setIngredientInput('');
    void updateRestrictions([...hiddenIngredients, ingredient]);
  }

  async function togglePreference(tag: string) {
    if (!user || savingPreferences || personalDataError || personalDataLoading) return;
    const updatedTags = preferredTags.includes(tag)
      ? preferredTags.filter((item) => item !== tag)
      : [...preferredTags, tag];
    setSavingPreferences(true);
    setPreferenceError('');
    try {
      await setPreferredTags(updatedTags);
    } catch (error) {
      setPreferenceError(error instanceof Error ? error.message : 'Não foi possível salvar suas preferências.');
      return;
    } finally {
      setSavingPreferences(false);
    }
  }

  async function updateRegion(value: BrazilianRegion | null) {
    if (!user || personalDataLoading || personalDataError) return;
    setRegionError('');
    try {
      await setPreferredRegion(value);
    } catch (error) {
      setRegionError(error instanceof Error ? error.message : 'Não foi possível salvar sua região.');
    }
  }

  async function handleExport() {
    setExportError('');
    try {
      const exported = await exportMyRecipes();
      const json = JSON.stringify(exported, null, 2);
      if (Platform.OS === 'web') {
        const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `sabores-da-terra-receitas-${new Date().toISOString().slice(0, 10)}.json`;
        anchor.click();
        URL.revokeObjectURL(url);
      } else {
        await Share.share({ title: 'Receitas exportadas', message: json });
      }
    } catch (error) {
      setExportError(error instanceof Error ? error.message : 'Não foi possível exportar suas receitas.');
    }
  }

  async function handleImport() {
    setImportError('');
    setImportMessage('');
    setImporting(true);
    try {
      const selected = await DocumentPicker.getDocumentAsync({
        type: ['application/json', 'text/csv', 'text/plain'],
        copyToCacheDirectory: true,
      });
      if (selected.canceled) return;
      const asset = selected.assets[0];
      if (asset.size !== undefined && asset.size > 1024 * 1024) {
        throw new Error('O arquivo deve ter no máximo 1 MB.');
      }
      const content = asset.file ? await asset.file.text() : await FileSystem.readAsStringAsync(asset.uri);
      const recipes = parseRecipeImport(content, asset.name);
      const result = await importMyRecipes(recipes);
      setImportMessage(`${result.importedCount} ${result.importedCount === 1 ? 'receita importada' : 'receitas importadas'}.`);
    } catch (error) {
      setImportError(error instanceof Error ? error.message : 'Não foi possível importar o arquivo.');
    } finally {
      setImporting(false);
    }
  }

  async function handleTemplateDownload(format: 'json' | 'csv') {
    if (templateBusyRef.current) return;
    templateBusyRef.current = true;
    setTemplateError('');
    setTemplateMessage('');
    setTemplateBusy(true);
    const fileName = `sabores-da-terra-template-receitas.${format}`;
    const content = format === 'json' ? recipeImportJsonTemplate : recipeImportCsvTemplate;
    const mimeType = format === 'json' ? 'application/json' : 'text/csv';
    try {
      if (Platform.OS === 'web') {
        const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = fileName;
        anchor.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      } else {
        if (!FileSystem.cacheDirectory) throw new Error('Não foi possível acessar o armazenamento temporário do dispositivo.');
        if (!await Sharing.isAvailableAsync()) throw new Error('O compartilhamento de arquivos não está disponível neste dispositivo.');
        const fileUri = `${FileSystem.cacheDirectory}${fileName}`;
        await FileSystem.writeAsStringAsync(fileUri, content, { encoding: FileSystem.EncodingType.UTF8 });
        await Sharing.shareAsync(fileUri, {
          dialogTitle: `Salvar template de receitas (${format.toUpperCase()})`,
          mimeType,
          UTI: format === 'json' ? 'public.json' : 'public.comma-separated-values-text',
        });
      }
      setTemplateMessage(`Template ${format.toUpperCase()} pronto para baixar ou salvar.`);
    } catch (error) {
      setTemplateError(error instanceof Error ? error.message : 'Não foi possível disponibilizar o template.');
    } finally {
      templateBusyRef.current = false;
      setTemplateBusy(false);
    }
  }

  function chooseTemplateFormat(format: 'json' | 'csv') {
    setTemplatePickerVisible(false);
    void handleTemplateDownload(format);
  }

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Animated.View entering={FadeInDown.duration(400).delay(40)} style={styles.profileHeader}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{displayName.trim().charAt(0).toUpperCase() || '?'}</Text></View>
            <View>
              <Text style={styles.eyebrow}>MEU PERFIL</Text>
              <Text style={styles.name}>{displayName}</Text>
              <Text style={styles.email}>{user?.email ?? ''}</Text>
            </View>
            {authError ? <Text accessibilityRole="alert" style={styles.errorText}>{authError}</Text> : null}
          </Animated.View>
          {!user ? <Pressable style={styles.menuItem} onPress={() => router.push('/login')}><Text style={styles.menuText}>Entrar ou criar uma conta</Text><AppIcon name="chevron-right" size={19} color="#7E786F" /></Pressable> : null}
          {user ? menuItems.map((item, index) => (
            <Animated.View key={item.label} entering={FadeInDown.duration(360).delay(100 + index * 55)}>
              <Pressable
                style={({ pressed }) => [styles.menuItem, pressed && styles.pressed]}
                onPress={() => router.push(item.path)}>
                <Text style={styles.menuText}>{item.label}</Text>
                <AppIcon name="chevron-right" size={19} color="#7E786F" />
              </Pressable>
            </Animated.View>
          )) : null}
          {user ? <Animated.View entering={FadeInDown.duration(360).delay(320)}>
            <Pressable
              style={({ pressed }) => [styles.menuItem, pressed && styles.pressed]}
              onPress={() => void handleExport()}>
              <Text style={styles.menuText}>Exportar minhas receitas (JSON)</Text>
              <AppIcon name="download" size={19} color="#7E786F" />
            </Pressable>
          </Animated.View> : null}
          {exportError ? <Text accessibilityRole="alert" style={styles.errorText}>{exportError}</Text> : null}
          {user ? <Animated.View entering={FadeInDown.duration(360).delay(350)}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: importing }}
              disabled={importing}
              style={({ pressed }) => [styles.menuItem, pressed && styles.pressed]}
              onPress={() => void handleImport()}>
              <Text style={styles.menuText}>{importing ? 'Importando receitas...' : 'Importar receitas (JSON/CSV)'}</Text>
              <AppIcon name="download" size={19} color="#7E786F" />
            </Pressable>
            <Text style={styles.restrictionsDescription}>Importe até 25 receitas por arquivo. O CSV usa as colunas title, description, prepTimeMinutes, servings, difficulty, ingredients, tags e steps; os três últimos campos são listas JSON. Mídias não são importadas.</Text>
            <Pressable
              accessibilityRole="button"
              disabled={templateBusy}
              onPress={() => setTemplatePickerVisible(true)}
              style={({ pressed }) => [styles.menuItem, pressed && styles.pressed, templateBusy && styles.disabledButton]}>
              <Text style={styles.menuText}>{templateBusy ? 'Preparando template...' : 'Escolher template JSON ou CSV'}</Text>
              <AppIcon name="download" size={19} color="#7E786F" />
            </Pressable>
          </Animated.View> : null}
          {templateError ? <Text accessibilityRole="alert" style={styles.errorText}>{templateError}</Text> : null}
          {templateMessage ? <Text accessibilityRole="status" style={styles.successText}>{templateMessage}</Text> : null}
          {importError ? <Text accessibilityRole="alert" style={styles.errorText}>{importError}</Text> : null}
          {importMessage ? <Text accessibilityRole="status" style={styles.successText}>{importMessage}</Text> : null}
          {user ? <Animated.View entering={FadeInDown.duration(360).delay(265)}>
            <Pressable
              style={({ pressed }) => [styles.menuItem, pressed && styles.pressed]}
              onPress={() => router.push('/settings')}>
              <Text style={styles.menuText}>Configurações</Text>
              <AppIcon name="chevron-right" size={19} color="#7E786F" />
            </Pressable>
          </Animated.View> : null}
          {user ? <Animated.View entering={FadeInDown.duration(400).delay(320)} style={styles.restrictionsCard}>
            <Text style={styles.restrictionsTitle}>Preferências alimentares</Text>
            <Text style={styles.restrictionsDescription}>Escolha os tipos de receita que devem aparecer nas recomendações e na busca.</Text>
            <View style={styles.preferenceChoices}>
              {dietaryTags.map((tag) => {
                const selected = preferredTags.includes(tag);
                return (
                  <Pressable
                    key={tag}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: selected, disabled: !user || savingPreferences || personalDataLoading || Boolean(personalDataError) }}
                    disabled={!user || savingPreferences || personalDataLoading || Boolean(personalDataError)}
                    onPress={() => void togglePreference(tag)}
                    style={[styles.preferenceChoice, selected && styles.preferenceChoiceSelected]}>
                    <Text style={[styles.preferenceChoiceText, selected && styles.preferenceChoiceTextSelected]}>{tag}</Text>
                  </Pressable>
                );
              })}
            </View>
            {!user ? <Text style={styles.restrictionsDescription}>Entre na sua conta para salvar suas preferências.</Text> : null}
            {savingPreferences ? <Text style={styles.restrictionsDescription}>Salvando preferências...</Text> : null}
            {preferenceError ? <Text accessibilityRole="alert" style={styles.errorText}>{preferenceError}</Text> : null}
          </Animated.View> : null}
          {user ? <Animated.View entering={FadeInDown.duration(400).delay(380)} style={styles.restrictionsCard}>
            <Text style={styles.restrictionsTitle}>Restrições alimentares</Text>
            <Text style={styles.restrictionsDescription}>Receitas com estes ingredientes serão ocultadas nas recomendações e na busca. Confira sempre os ingredientes e rótulos; esse filtro não garante segurança contra alergênicos ou contaminação cruzada.</Text>
            {!user ? <Text style={styles.restrictionsDescription}>Entre na sua conta para salvar suas restrições.</Text> : null}
            {personalDataLoading ? <Text style={styles.restrictionsDescription}>Carregando preferências...</Text> : null}
            {personalDataError ? <Text accessibilityRole="alert" style={styles.errorText}>{personalDataError}</Text> : null}
            <View style={styles.restrictionInputRow}>
              <TextInput
                value={ingredientInput}
                onChangeText={setIngredientInput}
                onSubmitEditing={addRestriction}
                placeholder="Ex.: amendoim"
                placeholderTextColor="#99928A"
                style={styles.restrictionInput}
                editable={Boolean(user) && !savingRestrictions && !personalDataLoading && !personalDataError}
                returnKeyType="done"
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Adicionar ingrediente a esconder"
                disabled={!user || savingRestrictions || personalDataLoading || Boolean(personalDataError) || !ingredientInput.trim()}
                onPress={addRestriction}
                style={styles.restrictionAddButton}>
                <AppIcon name="plus" size={20} color="#FCFAF5" />
              </Pressable>
            </View>
            {hiddenIngredients.map((ingredient) => (
              <View key={ingredient} style={styles.restrictionRow}>
                <Text style={styles.restrictionName}>{ingredient}</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Remover restrição de ${ingredient}`}
                  disabled={savingRestrictions || Boolean(personalDataError)}
                  onPress={() => void updateRestrictions(hiddenIngredients.filter((item) => item !== ingredient))}>
                  <Text style={styles.restrictionRemove}>Remover</Text>
                </Pressable>
              </View>
            ))}
            {restrictionError ? <Text accessibilityRole="alert" style={styles.errorText}>{restrictionError}</Text> : null}
          </Animated.View> : null}
          {user ? <Animated.View entering={FadeInDown.duration(400).delay(410)} style={styles.restrictionsCard}>
            <Text style={styles.restrictionsTitle}>Sazonalidade regional</Text>
            <Text style={styles.restrictionsDescription}>Escolha sua região. Há colheitas publicadas para 21 fruteiras amazônicas no Norte e janelas estimadas para hortaliças. Para testar, use “tomate” em uma receita: há estimativa para todas as regiões, inclusive com o nome “tomates”. Ingredientes fora da base aparecem como “Sem dado”.</Text>
            <View style={styles.preferenceChoices}>
              {brazilianRegions.map((item) => (
                <Pressable
                  key={item.id}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: region === item.id, disabled: personalDataLoading || Boolean(personalDataError) }}
                  disabled={personalDataLoading || Boolean(personalDataError)}
                  onPress={() => void updateRegion(item.id)}
                  style={[styles.preferenceChoice, region === item.id && styles.preferenceChoiceSelected]}>
                  <Text style={[styles.preferenceChoiceText, region === item.id && styles.preferenceChoiceTextSelected]}>{item.label}</Text>
                </Pressable>
              ))}
            </View>
            {region ? <Pressable accessibilityRole="button" onPress={() => void updateRegion(null)}><Text style={styles.restrictionRemove}>Remover região</Text></Pressable> : null}
            {regionError ? <Text accessibilityRole="alert" style={styles.errorText}>{regionError}</Text> : null}
          </Animated.View> : null}
          {user ? <Animated.View entering={FadeInDown.duration(360).delay(440)}>
            <Pressable style={({ pressed }) => [styles.logout, pressed && styles.pressed]} onPress={handleSignOut}>
              <Text style={styles.logoutText}>Sair</Text>
            </Pressable>
          </Animated.View> : null}
        </ScrollView>
      </SafeAreaView>
      <AppBottomNav />
      <Modal
        visible={templatePickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setTemplatePickerVisible(false)}>
        <View style={styles.templateModalRoot}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fechar seleção de template"
            style={styles.templateModalBackdrop}
            onPress={() => setTemplatePickerVisible(false)}
          />
          <View style={styles.templateModalCard}>
            <Text style={styles.templateModalTitle}>Qual formato você prefere?</Text>
            <Text style={styles.templateModalDescription}>Escolha apenas um arquivo para baixar ou salvar.</Text>
            <Pressable style={styles.templateFormatButton} onPress={() => chooseTemplateFormat('json')}>
              <Text style={styles.templateFormatTitle}>Template JSON</Text>
              <Text style={styles.templateFormatDescription}>Recomendado para importar dados estruturados.</Text>
            </Pressable>
            <Pressable style={styles.templateFormatButton} onPress={() => chooseTemplateFormat('csv')}>
              <Text style={styles.templateFormatTitle}>Template CSV</Text>
              <Text style={styles.templateFormatDescription}>Para editar em planilhas.</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => setTemplatePickerVisible(false)} style={styles.templateCancelButton}>
              <Text style={styles.templateCancelText}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
