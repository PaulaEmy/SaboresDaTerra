import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBottomNav } from '@/components/app-bottom-nav';
import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { dietaryTags } from '@/constants/diet-tags';
import {
  brazilianRegions,
  type BrazilianRegion,
} from '@/constants/seasonality';
import { useTheme } from '@/hooks/use-theme';
import { exportMyRecipes, importMyRecipes } from '@/services/auth-api';
import { parseRecipeImport } from '@/services/recipe-import';
import {
  recipeImportCsvTemplate,
  recipeImportJsonTemplate,
} from '@/services/recipe-import-templates';
import { profileStyles as styles } from '@/styles/profile.styles';

const menuItems = [
  { label: 'Minhas receitas', path: '/my-recipes' as const },
  { label: 'Salvas', path: '/favorites' as const },
  { label: 'Receitas offline', path: '/offline' as const },
  { label: 'Minha cozinha', path: '/kitchen' as const },
  { label: 'Histórico de atividades', path: '/history' as const },
];

export default function ProfileScreen() {
  const {
    user,
    authError,
    hiddenIngredients,
    preferredTags,
    region,
    personalDataError,
    personalDataLoading,
    setHiddenIngredients,
    setPreferredRegion,
    setPreferredTags,
    signOut,
  } = useAppState();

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

  const themedInput = {
    color: colors.text,
    backgroundColor: colors.backgroundElement,
    borderColor: colors.border,
    borderWidth,
  };

  const themedButton = {
    backgroundColor: colors.backgroundSelected,
    borderColor: colors.border,
    borderWidth,
  };

  const themedSelectedButton = {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    borderWidth,
  };

  const themedSelectedText = {
    color: colors.buttonText,
  };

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
      setRestrictionError(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar as restrições.',
      );
      return;
    } finally {
      setSavingRestrictions(false);
    }
  }

  function addRestriction() {
    const ingredient = ingredientInput.trim();

    if (personalDataError) return;

    if (
      !ingredient ||
      hiddenIngredients.some(
        (item) =>
          item.toLocaleLowerCase() === ingredient.toLocaleLowerCase(),
      )
    ) {
      return;
    }

    if (hiddenIngredients.length >= 50) {
      setRestrictionError('Você pode esconder até 50 ingredientes.');
      return;
    }

    setIngredientInput('');
    void updateRestrictions([...hiddenIngredients, ingredient]);
  }

  async function togglePreference(tag: string) {
    if (
      !user ||
      savingPreferences ||
      personalDataError ||
      personalDataLoading
    ) {
      return;
    }

    const updatedTags = preferredTags.includes(tag)
      ? preferredTags.filter((item) => item !== tag)
      : [...preferredTags, tag];

    setSavingPreferences(true);
    setPreferenceError('');

    try {
      await setPreferredTags(updatedTags);
    } catch (error) {
      setPreferenceError(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar suas preferências.',
      );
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
      setRegionError(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar sua região.',
      );
    }
  }

  async function handleExport() {
    setExportError('');

    try {
      const exported = await exportMyRecipes();
      const json = JSON.stringify(exported, null, 2);

      if (Platform.OS === 'web') {
        const blob = new Blob([json], {
          type: 'application/json;charset=utf-8',
        });

        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');

        anchor.href = url;
        anchor.download = `sabores-da-terra-receitas-${new Date()
          .toISOString()
          .slice(0, 10)}.json`;

        anchor.click();
        URL.revokeObjectURL(url);
      } else {
        await Share.share({
          title: 'Receitas exportadas',
          message: json,
        });
      }
    } catch (error) {
      setExportError(
        error instanceof Error
          ? error.message
          : 'Não foi possível exportar suas receitas.',
      );
    }
  }

async function handleImport() {
  setImportError('');
  setImportMessage('');
  setImporting(true);

  let temporaryFileUri: string | null = null;

  try {
    const selected = await DocumentPicker.getDocumentAsync({
      type: [
        'application/json',
        'text/csv',
        'text/plain',
      ],
      copyToCacheDirectory: false,
      multiple: false,
    });

    if (selected.canceled) return;

    const asset = selected.assets[0];

    if (asset.size !== undefined && asset.size > 1024 * 1024) {
      throw new Error('O arquivo deve ter no máximo 1 MB.');
    }

    if (!asset.uri) {
      throw new Error('Não foi possível localizar o arquivo selecionado.');
    }

    if (!FileSystem.cacheDirectory) {
      throw new Error(
        'Não foi possível acessar o armazenamento temporário.',
      );
    }

    temporaryFileUri =
      `${FileSystem.cacheDirectory}import-${Date.now()}.tmp`;

    // Copia o arquivo selecionado para o cache do aplicativo.
    await FileSystem.copyAsync({
      from: asset.uri,
      to: temporaryFileUri,
    });

    // Lê a cópia local, não a URI original do seletor.
    const content = await FileSystem.readAsStringAsync(
      temporaryFileUri,
      {
        encoding: FileSystem.EncodingType.UTF8,
      },
    );

    const recipes = parseRecipeImport(content, asset.name);
    const result = await importMyRecipes(recipes);

    setImportMessage(
      `${result.importedCount} ${
        result.importedCount === 1
          ? 'receita importada'
          : 'receitas importadas'
      }.`,
    );
  } catch (error) {
    console.error('Erro ao importar receitas:', error);

    setImportError(
      error instanceof Error
        ? error.message
        : 'Não foi possível importar o arquivo.',
    );
  } finally {
    if (temporaryFileUri) {
      try {
        await FileSystem.deleteAsync(temporaryFileUri, {
          idempotent: true,
        });
      } catch {
        // A limpeza do arquivo temporário não impede a importação.
      }
    }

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
    const content =
      format === 'json'
        ? recipeImportJsonTemplate
        : recipeImportCsvTemplate;

    const mimeType =
      format === 'json' ? 'application/json' : 'text/csv';

    try {
      if (Platform.OS === 'web') {
        const blob = new Blob([content], {
          type: `${mimeType};charset=utf-8`,
        });

        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');

        anchor.href = url;
        anchor.download = fileName;
        anchor.click();

        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      } else {
        if (!FileSystem.cacheDirectory) {
          throw new Error(
            'Não foi possível acessar o armazenamento temporário do dispositivo.',
          );
        }

        if (!(await Sharing.isAvailableAsync())) {
          throw new Error(
            'O compartilhamento de arquivos não está disponível neste dispositivo.',
          );
        }

        const fileUri = `${FileSystem.cacheDirectory}${fileName}`;

        await FileSystem.writeAsStringAsync(fileUri, content, {
          encoding: FileSystem.EncodingType.UTF8,
        });

        await Sharing.shareAsync(fileUri, {
          dialogTitle: `Salvar template de receitas (${format.toUpperCase()})`,
          mimeType,
          UTI:
            format === 'json'
              ? 'public.json'
              : 'public.comma-separated-values-text',
        });
      }

      setTemplateMessage(
        `Template ${format.toUpperCase()} pronto para baixar ou salvar.`,
      );
    } catch (error) {
      setTemplateError(
        error instanceof Error
          ? error.message
          : 'Não foi possível disponibilizar o template.',
      );
    } finally {
      templateBusyRef.current = false;
      setTemplateBusy(false);
    }
  }

  function chooseTemplateFormat(format: 'json' | 'csv') {
    setTemplatePickerVisible(false);
    void handleTemplateDownload(format);
  }

  const alertStyle = {
    color: colors.text,
    backgroundColor: colors.backgroundSelected,
    borderColor: colors.border,
    borderWidth,
    borderRadius: 8,
    padding: 10,
  };

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: colors.background },
      ]}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            entering={FadeInDown.duration(400).delay(40)}
            style={[styles.profileHeader, themedCard]}
          >
            <View
              style={[
                styles.avatar,
                {
                  backgroundColor: colors.primary,
                  borderColor: colors.border,
                  borderWidth,
                },
              ]}
            >
              <Text
                style={[
                  styles.avatarText,
                  themedSelectedText,
                ]}
              >
                {displayName.trim().charAt(0).toUpperCase() || '?'}
              </Text>
            </View>

            <View>
              <Text style={[styles.eyebrow, themedSecondaryText]}>
                MEU PERFIL
              </Text>

              <Text style={[styles.name, themedText]}>
                {displayName}
              </Text>

              <Text style={[styles.email, themedSecondaryText]}>
                {user?.email ?? ''}
              </Text>
            </View>

            {authError ? (
              <Text
                accessibilityRole="alert"
                style={[styles.errorText, alertStyle]}
              >
                {authError}
              </Text>
            ) : null}
          </Animated.View>

          {!user ? (
            <Pressable
              accessibilityRole="button"
              style={[styles.menuItem, themedCard]}
              onPress={() => router.push('/login')}
            >
              <Text style={[styles.menuText, themedText]}>
                Entrar ou criar uma conta
              </Text>

              <AppIcon
                name="chevron-right"
                size={19}
                color={colors.textSecondary}
              />
            </Pressable>
          ) : null}

          {user
            ? menuItems.map((item, index) => (
                <Animated.View
                  key={item.label}
                  entering={FadeInDown.duration(360).delay(
                    100 + index * 55,
                  )}
                >
                  <Pressable
                    style={({ pressed }) => [
                      styles.menuItem,
                      themedCard,
                      pressed && styles.pressed,
                    ]}
                    onPress={() => router.push(item.path)}
                  >
                    <Text style={[styles.menuText, themedText]}>
                      {item.label}
                    </Text>

                    <AppIcon
                      name="chevron-right"
                      size={19}
                      color={colors.textSecondary}
                    />
                  </Pressable>
                </Animated.View>
              ))
            : null}

          {user ? (
            <Animated.View
              entering={FadeInDown.duration(360).delay(320)}
            >
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.menuItem,
                  themedCard,
                  pressed && styles.pressed,
                ]}
                onPress={() => void handleExport()}
              >
                <Text style={[styles.menuText, themedText]}>
                  Exportar minhas receitas (JSON)
                </Text>

                <AppIcon
                  name="download"
                  size={19}
                  color={colors.textSecondary}
                />
              </Pressable>
            </Animated.View>
          ) : null}

          {exportError ? (
            <Text
              accessibilityRole="alert"
              style={[styles.errorText, alertStyle]}
            >
              {exportError}
            </Text>
          ) : null}

          {user ? (
            <Animated.View
              entering={FadeInDown.duration(360).delay(350)}
            >
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: importing }}
                disabled={importing}
                style={({ pressed }) => [
                  styles.menuItem,
                  themedCard,
                  pressed && styles.pressed,
                ]}
                onPress={() => void handleImport()}
              >
                <Text style={[styles.menuText, themedText]}>
                  {importing
                    ? 'Importando receitas...'
                    : 'Importar receitas (JSON/CSV)'}
                </Text>

                <AppIcon
                  name="download"
                  size={19}
                  color={colors.textSecondary}
                />
              </Pressable>

              <Text
                style={[
                  styles.restrictionsDescription,
                  themedSecondaryText,
                ]}
              >
                Importe até 25 receitas por arquivo.
              </Text>

              <Pressable
                accessibilityRole="button"
                disabled={templateBusy}
                onPress={() => setTemplatePickerVisible(true)}
                style={({ pressed }) => [
                  styles.menuItem,
                  themedCard,
                  pressed && styles.pressed,
                  templateBusy && styles.disabledButton,
                ]}
              >
                <Text style={[styles.menuText, themedText]}>
                  {templateBusy
                    ? 'Preparando template...'
                    : 'Escolher template JSON ou CSV'}
                </Text>

                <AppIcon
                  name="download"
                  size={19}
                  color={colors.textSecondary}
                />
              </Pressable>
            </Animated.View>
          ) : null}

          {templateError ? (
            <Text
              accessibilityRole="alert"
              style={[styles.errorText, alertStyle]}
            >
              {templateError}
            </Text>
          ) : null}

          {templateMessage ? (
            <Text
              accessibilityLiveRegion="polite"
              style={[styles.successText, alertStyle]}
            >
              {templateMessage}
            </Text>
          ) : null}

          {importError ? (
            <Text
              accessibilityRole="alert"
              style={[styles.errorText, alertStyle]}
            >
              {importError}
            </Text>
          ) : null}

          {importMessage ? (
            <Text
              accessibilityLiveRegion="polite"
              style={[styles.successText, alertStyle]}
            >
              {importMessage}
            </Text>
          ) : null}

          {user ? (
            <Animated.View
              entering={FadeInDown.duration(360).delay(265)}
            >
              <Pressable
                style={({ pressed }) => [
                  styles.menuItem,
                  themedCard,
                  pressed && styles.pressed,
                ]}
                onPress={() => router.push('/settings')}
              >
                <Text style={[styles.menuText, themedText]}>
                  Configurações
                </Text>

                <AppIcon
                  name="chevron-right"
                  size={19}
                  color={colors.textSecondary}
                />
              </Pressable>
            </Animated.View>
          ) : null}

          {user ? (
            <Animated.View
              entering={FadeInDown.duration(400).delay(320)}
              style={[styles.restrictionsCard, themedCard]}
            >
              <Text
                style={[
                  styles.restrictionsTitle,
                  themedText,
                ]}
              >
                Preferências alimentares
              </Text>

              <Text
                style={[
                  styles.restrictionsDescription,
                  themedSecondaryText,
                ]}
              >
                Escolha os tipos de receita que devem aparecer nas
                recomendações e na busca.
              </Text>

              <View style={styles.preferenceChoices}>
                {dietaryTags.map((tag) => {
                  const selected = preferredTags.includes(tag);

                  return (
                    <Pressable
                      key={tag}
                      accessibilityRole="checkbox"
                      accessibilityLabel={tag}
                      accessibilityState={{
                        checked: selected,
                        disabled:
                          !user ||
                          savingPreferences ||
                          personalDataLoading ||
                          Boolean(personalDataError),
                      }}
                      disabled={
                        !user ||
                        savingPreferences ||
                        personalDataLoading ||
                        Boolean(personalDataError)
                      }
                      onPress={() => void togglePreference(tag)}
                      style={[
                        styles.preferenceChoice,
                        themedButton,
                        selected && styles.preferenceChoiceSelected,
                        selected && themedSelectedButton,
                      ]}
                    >
                      <Text
                        style={[
                          styles.preferenceChoiceText,
                          themedText,
                          selected &&
                            styles.preferenceChoiceTextSelected,
                          selected && themedSelectedText,
                        ]}
                      >
                        {tag}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {savingPreferences ? (
                <Text
                  style={[
                    styles.restrictionsDescription,
                    themedSecondaryText,
                  ]}
                >
                  Salvando preferências...
                </Text>
              ) : null}

              {preferenceError ? (
                <Text
                  accessibilityRole="alert"
                  style={[styles.errorText, alertStyle]}
                >
                  {preferenceError}
                </Text>
              ) : null}
            </Animated.View>
          ) : null}

          {user ? (
            <Animated.View
              entering={FadeInDown.duration(400).delay(380)}
              style={[styles.restrictionsCard, themedCard]}
            >
              <Text
                style={[
                  styles.restrictionsTitle,
                  themedText,
                ]}
              >
                Restrições alimentares
              </Text>

              <Text
                style={[
                  styles.restrictionsDescription,
                  themedSecondaryText,
                ]}
              >
                Receitas com estes ingredientes serão ocultadas nas
                recomendações e na busca. Confira sempre os ingredientes
                e rótulos; esse filtro não garante segurança contra
                alergênicos ou contaminação cruzada.
              </Text>

              {personalDataLoading ? (
                <Text
                  style={[
                    styles.restrictionsDescription,
                    themedSecondaryText,
                  ]}
                >
                  Carregando preferências...
                </Text>
              ) : null}

              {personalDataError ? (
                <Text
                  accessibilityRole="alert"
                  style={[styles.errorText, alertStyle]}
                >
                  {personalDataError}
                </Text>
              ) : null}

              <View style={styles.restrictionInputRow}>
                <TextInput
                  value={ingredientInput}
                  onChangeText={setIngredientInput}
                  onSubmitEditing={addRestriction}
                  placeholder="Ex.: amendoim"
                  placeholderTextColor={colors.textSecondary}
                  style={[
                    styles.restrictionInput,
                    themedInput,
                  ]}
                  editable={
                    Boolean(user) &&
                    !savingRestrictions &&
                    !personalDataLoading &&
                    !personalDataError
                  }
                  returnKeyType="done"
                  accessibilityLabel="Ingrediente a esconder"
                />

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Adicionar ingrediente a esconder"
                  accessibilityState={{
                    disabled:
                      !user ||
                      savingRestrictions ||
                      personalDataLoading ||
                      Boolean(personalDataError) ||
                      !ingredientInput.trim(),
                  }}
                  disabled={
                    !user ||
                    savingRestrictions ||
                    personalDataLoading ||
                    Boolean(personalDataError) ||
                    !ingredientInput.trim()
                  }
                  onPress={addRestriction}
                  style={[
                    styles.restrictionAddButton,
                    {
                      backgroundColor: colors.primary,
                      borderColor: colors.border,
                      borderWidth,
                    },
                  ]}
                >
                  <AppIcon
                    name="plus"
                    size={20}
                    color={colors.buttonText}
                  />
                </Pressable>
              </View>

              {hiddenIngredients.map((ingredient) => (
                <View
                  key={ingredient}
                  style={[
                    styles.restrictionRow,
                    { borderBottomColor: colors.border },
                  ]}
                >
                  <Text
                    style={[
                      styles.restrictionName,
                      themedText,
                    ]}
                  >
                    {ingredient}
                  </Text>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remover restrição de ${ingredient}`}
                    accessibilityState={{
                      disabled:
                        savingRestrictions ||
                        Boolean(personalDataError),
                    }}
                    disabled={
                      savingRestrictions ||
                      Boolean(personalDataError)
                    }
                    onPress={() =>
                      void updateRestrictions(
                        hiddenIngredients.filter(
                          (item) => item !== ingredient,
                        ),
                      )
                    }
                  >
                    <Text
                      style={[
                        styles.restrictionRemove,
                        { color: colors.primary },
                      ]}
                    >
                      Remover
                    </Text>
                  </Pressable>
                </View>
              ))}

              {restrictionError ? (
                <Text
                  accessibilityRole="alert"
                  style={[styles.errorText, alertStyle]}
                >
                  {restrictionError}
                </Text>
              ) : null}
            </Animated.View>
          ) : null}

          {user ? (
            <Animated.View
              entering={FadeInDown.duration(400).delay(410)}
              style={[styles.restrictionsCard, themedCard]}
            >
              <Text
                style={[
                  styles.restrictionsTitle,
                  themedText,
                ]}
              >
                Sazonalidade regional
              </Text>

              <Text
                style={[
                  styles.restrictionsDescription,
                  themedSecondaryText,
                ]}
              >
                Escolha sua região. Ingredientes fora da base aparecem
                como “Sem dado”.
              </Text>

              <View style={styles.preferenceChoices}>
                {brazilianRegions.map((item) => {
                  const selected = region === item.id;

                  return (
                    <Pressable
                      key={item.id}
                      accessibilityRole="radio"
                      accessibilityLabel={item.label}
                      accessibilityState={{
                        selected,
                        disabled:
                          personalDataLoading ||
                          Boolean(personalDataError),
                      }}
                      disabled={
                        personalDataLoading ||
                        Boolean(personalDataError)
                      }
                      onPress={() => void updateRegion(item.id)}
                      style={[
                        styles.preferenceChoice,
                        themedButton,
                        selected && styles.preferenceChoiceSelected,
                        selected && themedSelectedButton,
                      ]}
                    >
                      <Text
                        style={[
                          styles.preferenceChoiceText,
                          themedText,
                          selected &&
                            styles.preferenceChoiceTextSelected,
                          selected && themedSelectedText,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {region ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => void updateRegion(null)}
                >
                  <Text
                    style={[
                      styles.restrictionRemove,
                      { color: colors.primary },
                    ]}
                  >
                    Remover região
                  </Text>
                </Pressable>
              ) : null}

              {regionError ? (
                <Text
                  accessibilityRole="alert"
                  style={[styles.errorText, alertStyle]}
                >
                  {regionError}
                </Text>
              ) : null}
            </Animated.View>
          ) : null}

          {user ? (
            <Animated.View
              entering={FadeInDown.duration(360).delay(440)}
            >
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.logout,
                  {
                    backgroundColor: colors.backgroundElement,
                    borderColor: colors.border,
                    borderWidth,
                  },
                  pressed && styles.pressed,
                ]}
                onPress={() => void handleSignOut()}
              >
                <Text
                  style={[
                    styles.logoutText,
                    themedText,
                  ]}
                >
                  Sair
                </Text>
              </Pressable>
            </Animated.View>
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <AppBottomNav />

      <Modal
        visible={templatePickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setTemplatePickerVisible(false)}
      >
        <View style={styles.templateModalRoot}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fechar seleção de template"
            style={[
              styles.templateModalBackdrop,
              { backgroundColor: 'rgba(0, 0, 0, 0.65)' },
            ]}
            onPress={() => setTemplatePickerVisible(false)}
          />

          <View
            style={[
              styles.templateModalCard,
              themedCard,
            ]}
          >
            <Text
              style={[
                styles.templateModalTitle,
                themedText,
              ]}
              accessibilityRole="header"
            >
              Qual formato você prefere?
            </Text>

            <Text
              style={[
                styles.templateModalDescription,
                themedSecondaryText,
              ]}
            >
              Escolha apenas um arquivo para baixar ou salvar.
            </Text>

            <Pressable
              accessibilityRole="button"
              style={[
                styles.templateFormatButton,
                themedButton,
              ]}
              onPress={() => chooseTemplateFormat('json')}
            >
              <Text
                style={[
                  styles.templateFormatTitle,
                  themedText,
                ]}
              >
                Template JSON
              </Text>

              <Text
                style={[
                  styles.templateFormatDescription,
                  themedSecondaryText,
                ]}
              >
                Recomendado para importar dados estruturados.
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              style={[
                styles.templateFormatButton,
                themedButton,
              ]}
              onPress={() => chooseTemplateFormat('csv')}
            >
              <Text
                style={[
                  styles.templateFormatTitle,
                  themedText,
                ]}
              >
                Template CSV
              </Text>

              <Text
                style={[
                  styles.templateFormatDescription,
                  themedSecondaryText,
                ]}
              >
                Para editar em planilhas.
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => setTemplatePickerVisible(false)}
              style={[
                styles.templateCancelButton,
                themedButton,
              ]}
            >
              <Text
                style={[
                  styles.templateCancelText,
                  themedText,
                ]}
              >
                Cancelar
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}