
import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Image,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import { AuthHeader, AuthScreen, Field, PrimaryButton } from '@/components/auth-ui';
import { useAppState } from '@/components/app-state';
import { AppIcon } from '@/components/app-icon';
import { dietaryTags } from '@/constants/diet-tags';
import {
  createRecipe,
  getRecipe,
  updateRecipe,
  uploadRecipeMedia,
  type RecipeInput,
  type RecipeMediaUpload,
  type UserRecipe,
} from '@/services/auth-api';
import { isTacoFoodName, searchTacoFoods } from '@/services/recipe-nutrition';
import { useTheme } from '@/hooks/use-theme';
import { createUserRecipesStyles } from '@/styles/user-recipes.styles';

const difficultyOptions: UserRecipe['difficulty'][] = [
  'Fácil',
  'Médio',
  'Difícil',
];

const suggestedTags = dietaryTags;

async function readRecipeDraft(key: string) {
  if (Platform.OS === 'web') {
    return localStorage.getItem(key);
  }

  return AsyncStorage.getItem(key);
}

async function writeRecipeDraft(key: string, value: string) {
  if (Platform.OS === 'web') {
    localStorage.setItem(key, value);
    return;
  }

  await AsyncStorage.setItem(key, value);
}

async function deleteRecipeDraft(key: string) {
  if (Platform.OS === 'web') {
    localStorage.removeItem(key);
    return;
  }

  await AsyncStorage.removeItem(key);
}

export default function CreateRecipeScreen() {
  const { user, authLoading } = useAppState();
  const { editId } = useLocalSearchParams<{ editId?: string }>();

  const theme = useTheme();
  const styles = createUserRecipesStyles(theme);

  const audioRecorder = useAudioRecorder({
    ...RecordingPresets.HIGH_QUALITY,
    directory: 'document',
  });

  const recordingState = useAudioRecorderState(audioRecorder);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [prepTime, setPrepTime] = useState('');
  const [servings, setServings] = useState('');
  const [difficulty, setDifficulty] = useState<UserRecipe['difficulty'] | ''>('');

  const [ingredients, setIngredients] = useState<
    RecipeInput['ingredients']
  >([
    {
      name: '',
      quantity: '',
      substituteName: '',
      substituteQuantity: '',
    },
  ]);

  const [tags, setTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [steps, setSteps] = useState(['']);

  const [audio, setAudio] = useState<RecipeMediaUpload | null>(null);
  const [video, setVideo] = useState<RecipeMediaUpload | null>(null);
  const [image, setImage] = useState<RecipeMediaUpload | null>(null);

  const [createdRecipeId, setCreatedRecipeId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loadingRecipe, setLoadingRecipe] = useState(Boolean(editId));
  const [draftLoaded, setDraftLoaded] = useState(Boolean(editId));
  const [draftSavedAt, setDraftSavedAt] = useState<Date | null>(null);

  const draftKey = `recipe-draft:${user?.id ?? 'guest'}:${editId ?? 'new'}`;

  // Carrega uma receita existente para edição.
  useEffect(() => {
    if (!editId || authLoading || !user) return;

    let active = true;

    getRecipe(editId)
      .then((recipe) => {
        if (!active) return;

        setTitle(recipe.title);
        setDescription(recipe.description);
        setPrepTime(String(recipe.prepTimeMinutes));
        setServings(String(recipe.servings));
        setDifficulty(recipe.difficulty);

        setIngredients(
          recipe.ingredients.length
            ? recipe.ingredients.map((ingredient) => ({
                ...ingredient,
                substituteName: ingredient.substituteName ?? '',
                substituteQuantity: ingredient.substituteQuantity ?? '',
              }))
            : [
                {
                  name: '',
                  quantity: '',
                  substituteName: '',
                  substituteQuantity: '',
                },
              ],
        );

        setTags(recipe.tags ?? []);
        setSteps(recipe.steps.length ? recipe.steps : ['']);
        setCreatedRecipeId(recipe.id);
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
        if (active) setLoadingRecipe(false);
      });

    return () => {
      active = false;
    };
  }, [authLoading, editId, user]);

  // Recupera o rascunho salvo anteriormente.
  useEffect(() => {
    if (editId || authLoading || !user) return;

    let active = true;

    readRecipeDraft(draftKey)
      .then((raw) => {
        if (!active || !raw) return;

        const draft = JSON.parse(raw) as Partial<{
          title: string;
          description: string;
          prepTime: string;
          servings: string;
          difficulty: UserRecipe['difficulty'];
          ingredients: RecipeInput['ingredients'];
          tags: string[];
          steps: string[];
        }>;

        setTitle(draft.title ?? '');
        setDescription(draft.description ?? '');
        setPrepTime(draft.prepTime ?? '');
        setServings(draft.servings ?? '');
        setDifficulty(draft.difficulty ?? '');

        setIngredients(
          draft.ingredients ?? [
            {
              name: '',
              quantity: '',
              substituteName: '',
              substituteQuantity: '',
            },
          ],
        );

        setTags(draft.tags ?? []);
        setSteps(draft.steps ?? []);
        if (!draft.steps?.length) setSteps(['']);

        setDraftSavedAt(new Date());
      })
      .catch(() => {
        if (active) {
          setError('Não foi possível recuperar o rascunho salvo.');
        }
      })
      .finally(() => {
        if (active) setDraftLoaded(true);
      });

    return () => {
      active = false;
    };
  }, [authLoading, draftKey, editId, user]);

  // Salva automaticamente o rascunho após 700 ms sem alterações.
  useEffect(() => {
    if (!draftLoaded || authLoading || !user || editId) return;

    const hasContent = Boolean(
      title.trim() ||
      description.trim() ||
      ingredients.some((item) => item.name.trim()) ||
      steps.some((step) => step.trim()),
    );

    if (!hasContent) return;

    const timeout = setTimeout(() => {
      const draft = {
        title,
        description,
        prepTime,
        servings,
        difficulty,
        ingredients,
        tags,
        steps,
        savedAt: new Date().toISOString(),
      };

      writeRecipeDraft(draftKey, JSON.stringify(draft))
        .then(() => setDraftSavedAt(new Date()))
        .catch(() => {
          setError('Não foi possível salvar automaticamente o rascunho.');
        });
    }, 700);

    return () => clearTimeout(timeout);
  }, [
    authLoading,
    draftLoaded,
    draftKey,
    editId,
    user,
    title,
    description,
    prepTime,
    servings,
    difficulty,
    ingredients,
    tags,
    steps,
  ]);

  async function toggleAudioRecording() {
    setError('');

    try {
      if (recordingState.isRecording) {
        await audioRecorder.stop();

        if (audioRecorder.uri) {
          setAudio({
            uri: audioRecorder.uri,
            name: `receita-${Date.now()}.${Platform.OS === 'web' ? 'webm' : 'm4a'}`,
            type: Platform.OS === 'web' ? 'audio/webm' : 'audio/mp4',
          });
        }

        return;
      }

      const permission = await AudioModule.requestRecordingPermissionsAsync();

      if (!permission.granted) {
        setError('Permita o acesso ao microfone para gravar o áudio.');
        return;
      }

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      await audioRecorder.prepareToRecordAsync();
      audioRecorder.record();
    } catch (recordError) {
      setError(
        recordError instanceof Error
          ? recordError.message
          : 'Não foi possível gravar o áudio.',
      );
    }
  }

  async function captureVideo() {
    setError('');

    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        setError('Permita o acesso à câmera para gravar um vídeo.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['videos'],
        videoMaxDuration: 30,
      });

      if (result.canceled) return;

      const asset = result.assets[0];

      if (
        asset.duration !== undefined &&
        asset.duration !== null &&
        asset.duration > 30_000
      ) {
        setError('O vídeo da receita deve ter no máximo 30 segundos.');
        return;
      }

      setVideo({
        uri: asset.uri,
        name: asset.fileName ?? `receita-${Date.now()}.mp4`,
        type: asset.mimeType ?? 'video/mp4',
        file: asset.file,
      });
    } catch (captureError) {
      setError(
        captureError instanceof Error
          ? captureError.message
          : 'Não foi possível gravar o vídeo.',
      );
    }
  }

  async function chooseRecipeImage() {
    setError('');

    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        setError('Permita o acesso às fotos para escolher uma imagem da receita.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.85,
      });

      if (result.canceled) return;

      const asset = result.assets[0];

      setImage({
        uri: asset.uri,
        name: asset.fileName ?? `receita-${Date.now()}.jpg`,
        type: asset.mimeType ?? 'image/jpeg',
        file: asset.file,
      });
    } catch (imageError) {
      setError(
        imageError instanceof Error
          ? imageError.message
          : 'Não foi possível escolher a imagem.',
      );
    }
  }

  function addCustomTag() {
    const tag = customTag.trim();

    if (
      !tag ||
      tags.some(
        (item) => item.toLocaleLowerCase() === tag.toLocaleLowerCase(),
      )
    ) {
      return;
    }

    if (tags.length >= 20) {
      setError('Uma receita pode ter no máximo 20 tags.');
      return;
    }

    setTags((current) => [...current, tag]);
    setCustomTag('');
    setError('');
  }

  async function handleCreateRecipe() {
    if (submitting) return;

    setError('');

    const missingFields: string[] = [];

    if (!title.trim()) missingFields.push('nome');
    if (!description.trim()) missingFields.push('descrição');

    if (
      !Number.isInteger(Number(prepTime)) ||
      Number(prepTime) < 1 ||
      Number(prepTime) > 1440
    ) {
      missingFields.push('tempo de preparo');
    }

    if (
      !Number.isInteger(Number(servings)) ||
      Number(servings) < 1 ||
      Number(servings) > 99
    ) {
      missingFields.push('porções');
    }

    if (!difficulty) missingFields.push('dificuldade');

    if (
      !ingredients.length ||
      ingredients.some(
        (item) => !item.name.trim() || !item.quantity.trim(),
      )
    ) {
      missingFields.push('ingredientes e quantidades');
    }

    if (!steps.length || steps.some((step) => !step.trim())) {
      missingFields.push('todos os passos');
    }

    if (missingFields.length) {
      setError(
        `Preencha os campos obrigatórios: ${missingFields.join(', ')}.`,
      );
      return;
    }

    if (!difficulty) return;

    setSubmitting(true);

    try {
      const cleanIngredients = ingredients
        .map((item) => ({
          name: item.name.trim(),
          quantity: item.quantity.trim(),
          substituteName: item.substituteName?.trim() ?? '',
          substituteQuantity: item.substituteQuantity?.trim() ?? '',
        }))
        .filter((item) => item.name);

      const cleanSteps = steps
        .map((step) => step.trim())
        .filter(Boolean);

      const input = {
        title: title.trim(),
        description: description.trim(),
        prepTimeMinutes: Number(prepTime),
        servings: Number(servings),
        difficulty,
        ingredients: cleanIngredients,
        tags,
        steps: cleanSteps,
      };

      let recipeId = editId ?? createdRecipeId;

      if (editId) {
        await updateRecipe(editId, input);
      } else if (!recipeId) {
        const result = await createRecipe(input);
        recipeId = result.id;
        setCreatedRecipeId(recipeId);
      }

      if (recipeId && (image || audio || video)) {
        await uploadRecipeMedia(recipeId, {
          image: image ?? undefined,
          audio: audio ?? undefined,
          video: video ?? undefined,
        });
      }

      if (!editId) {
        await deleteRecipeDraft(draftKey).catch(() => undefined);
      }

      router.replace('/my-recipes');
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : 'Não foi possível salvar a receita.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthScreen>
      <AuthHeader title={editId ? 'Editar receita' : 'Nova receita'} />

      {!editId && user ? (
        <Text
          accessibilityLiveRegion="polite"
          style={styles.emptyText}
        >
          {draftSavedAt
            ? `Rascunho salvo automaticamente às ${draftSavedAt.toLocaleTimeString(
                'pt-BR',
                { hour: '2-digit', minute: '2-digit' },
              )}.`
            : 'As alterações serão salvas automaticamente como rascunho neste dispositivo.'}
        </Text>
      ) : null}

      {authLoading ? (
        <Text style={styles.emptyText}>Verificando sua sessão...</Text>
      ) : !user ? (
        <View style={styles.form}>
          <Text style={styles.description}>
            Entre ou crie uma conta para cadastrar e editar receitas.
          </Text>

          <PrimaryButton
            label="ENTRAR"
            onPress={() => router.replace('/login')}
          />

          <PrimaryButton
            label="CRIAR CONTA"
            onPress={() => router.push('/signup')}
          />
        </View>
      ) : (
        <View style={styles.form}>
          {loadingRecipe ? (
            <Text style={styles.emptyText}>Carregando receita...</Text>
          ) : null}

          <Field
            label="NOME DA RECEITA"
            placeholder="Ex.: Sopa de abóbora"
            autoCapitalize="sentences"
            value={title}
            onChangeText={setTitle}
          />

          <Field
            label="DESCRIÇÃO"
            placeholder="Conte um pouco sobre o prato"
            multiline
            numberOfLines={4}
            value={description}
            onChangeText={setDescription}
            style={styles.multiline}
          />

          <View style={styles.twoColumns}>
            <View style={styles.halfField}>
              <Field
                label="TEMPO (MIN)"
                keyboardType="number-pad"
                value={prepTime}
                onChangeText={setPrepTime}
              />
            </View>

            <View style={styles.halfField}>
              <Field
                label="PORÇÕES"
                keyboardType="number-pad"
                value={servings}
                onChangeText={setServings}
              />
            </View>
          </View>

          <Text style={styles.sectionTitle}>Dificuldade</Text>

          <View style={styles.choices}>
            {difficultyOptions.map((option) => (
              <Pressable
                key={option}
                onPress={() => setDifficulty(option)}
                style={[
                  styles.choice,
                  difficulty === option && styles.choiceSelected,
                ]}
              >
                <Text
                  style={[
                    styles.choiceText,
                    difficulty === option && styles.choiceTextSelected,
                  ]}
                >
                  {option}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Tags da receita</Text>

          <Text style={styles.tagDescription}>
            Marque as categorias alimentares para melhorar busca,
            recomendações e substituições. Também é possível adicionar tags
            personalizadas.
          </Text>

          <View style={styles.tagChoices}>
            {suggestedTags.map((tag) => {
              const selected = tags.some(
                (item) =>
                  item.toLocaleLowerCase() === tag.toLocaleLowerCase(),
              );

              return (
                <Pressable
                  key={tag}
                  onPress={() => {
                    if (selected) {
                      setTags((current) =>
                        current.filter(
                          (item) =>
                            item.toLocaleLowerCase() !==
                            tag.toLocaleLowerCase(),
                        ),
                      );
                    } else if (tags.length < 20) {
                      setTags((current) => [...current, tag]);
                    } else {
                      setError('Uma receita pode ter no máximo 20 tags.');
                    }
                  }}
                  style={[
                    styles.tagChoice,
                    selected && styles.choiceSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.choiceText,
                      selected && styles.choiceTextSelected,
                    ]}
                  >
                    {tag}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.tagInputRow}>
            <TextInput
              value={customTag}
              onChangeText={setCustomTag}
              onSubmitEditing={addCustomTag}
              placeholder="Ex.: Sem glúten"
              placeholderTextColor="#99928A"
              style={styles.tagInput}
              maxLength={40}
              returnKeyType="done"
            />

            <Pressable
              onPress={addCustomTag}
              style={styles.tagAddButton}
            >
              <Text style={styles.tagAddText}>Adicionar</Text>
            </Pressable>
          </View>

          {tags
            .filter(
              (tag) =>
                !suggestedTags.some(
                  (suggested) =>
                    suggested.toLocaleLowerCase() ===
                    tag.toLocaleLowerCase(),
                ),
            )
            .map((tag) => (
              <Pressable
                key={tag}
                accessibilityRole="button"
                accessibilityLabel={`Remover tag ${tag}`}
                onPress={() =>
                  setTags((current) =>
                    current.filter((item) => item !== tag),
                  )
                }
                style={styles.customTag}
              >
                <Text style={styles.customTagText}>{tag}</Text>
                <AppIcon name="x" size={15} color="#C9704D" />
              </Pressable>
            ))}

          <Text style={styles.sectionTitle}>Ingredientes</Text>

          {ingredients.map((ingredient, index) => {
            const tacoSuggestions = searchTacoFoods(ingredient.name);
            const substituteSuggestions = searchTacoFoods(
              ingredient.substituteName ?? '',
            );

            const exactTacoMatch = isTacoFoodName(ingredient.name);
            const exactSubstituteTacoMatch = isTacoFoodName(
              ingredient.substituteName ?? '',
            );

            return (
              <View
                key={index}
                style={styles.ingredientFormRow}
              >
                <View style={styles.row}>
                  <View style={styles.rowField}>
                    <Field
                      label={`INGREDIENTE ${index + 1}`}
                      placeholder="Ex.: farinha"
                      value={ingredient.name}
                      onChangeText={(name) =>
                        setIngredients((items) =>
                          items.map((item, itemIndex) =>
                            itemIndex === index
                              ? { ...item, name }
                              : item,
                          ),
                        )
                      }
                    />
                  </View>

                  <View style={styles.rowField}>
                    <Field
                      label="QUANTIDADE"
                      placeholder="Ex.: 200 g ou 0,5 kg"
                      value={ingredient.quantity}
                      onChangeText={(quantity) =>
                        setIngredients((items) =>
                          items.map((item, itemIndex) =>
                            itemIndex === index
                              ? { ...item, quantity }
                              : item,
                          ),
                        )
                      }
                    />
                  </View>

                  {ingredients.length > 1 ? (
                    <Pressable
                      accessibilityLabel={`Remover ingrediente ${index + 1}`}
                      onPress={() =>
                        setIngredients((items) =>
                          items.filter(
                            (_, itemIndex) => itemIndex !== index,
                          ),
                        )
                      }
                      style={styles.removeButton}
                    >
                      <AppIcon
                        name="x"
                        size={18}
                        color="#C9704D"
                      />
                    </Pressable>
                  ) : null}
                </View>

                {exactTacoMatch ? (
                  <Text style={styles.tacoPickerHint}>
                    Correspondência exata na TACO selecionada.
                  </Text>
                ) : ingredient.name.trim().length >= 2 ? (
                  <View style={styles.tacoPicker}>
                    <Text style={styles.tacoPickerHint}>
                      Escolha o descritor da TACO para incluir este
                      ingrediente no cálculo nutricional:
                    </Text>

                    {tacoSuggestions.length > 0 ? (
                      tacoSuggestions.map((food) => (
                        <Pressable
                          key={food.id}
                          accessibilityRole="button"
                          onPress={() =>
                            setIngredients((items) =>
                              items.map((item, itemIndex) =>
                                itemIndex === index
                                  ? { ...item, name: food.name }
                                  : item,
                              ),
                            )
                          }
                          style={styles.tacoOption}
                        >
                          <Text style={styles.tacoOptionText}>
                            {food.name}
                          </Text>
                        </Pressable>
                      ))
                    ) : (
                      <Text style={styles.tacoPickerHint}>
                        Nenhum descritor encontrado. O ingrediente pode
                        continuar na receita, mas não será calculado pela
                        TACO.
                      </Text>
                    )}
                  </View>
                ) : null}

                <View style={styles.row}>
                  <View style={styles.rowField}>
                    <Field
                      label="SUBSTITUTO (OPCIONAL)"
                      placeholder="Ex.: leite de aveia"
                      maxLength={160}
                      value={ingredient.substituteName ?? ''}
                      onChangeText={(substituteName) =>
                        setIngredients((items) =>
                          items.map((item, itemIndex) =>
                            itemIndex === index
                              ? { ...item, substituteName }
                              : item,
                          ),
                        )
                      }
                    />
                  </View>

                  <View style={styles.rowField}>
                    <Field
                      label="QUANTIDADE DO SUBSTITUTO (OPCIONAL)"
                      placeholder="Ex.: 1 xícara"
                      maxLength={80}
                      value={ingredient.substituteQuantity ?? ''}
                      onChangeText={(substituteQuantity) =>
                        setIngredients((items) =>
                          items.map((item, itemIndex) =>
                            itemIndex === index
                              ? { ...item, substituteQuantity }
                              : item,
                          ),
                        )
                      }
                    />
                  </View>
                </View>

                {exactSubstituteTacoMatch ? (
                  <Text style={styles.tacoPickerHint}>
                    Substituto selecionado na TACO.
                  </Text>
                ) : (ingredient.substituteName ?? '').trim().length >= 2 ? (
                  <View style={styles.tacoPicker}>
                    <Text style={styles.tacoPickerHint}>
                      Descritores TACO para o substituto (opcional):
                    </Text>

                    {substituteSuggestions.length > 0 ? (
                      substituteSuggestions.map((food) => (
                        <Pressable
                          key={food.id}
                          accessibilityRole="button"
                          onPress={() =>
                            setIngredients((items) =>
                              items.map((item, itemIndex) =>
                                itemIndex === index
                                  ? { ...item, substituteName: food.name }
                                  : item,
                              ),
                            )
                          }
                          style={styles.tacoOption}
                        >
                          <Text style={styles.tacoOptionText}>
                            {food.name}
                          </Text>
                        </Pressable>
                      ))
                    ) : (
                      <Text style={styles.tacoPickerHint}>
                        Nenhum descritor encontrado. O substituto pode
                        continuar como texto livre.
                      </Text>
                    )}
                  </View>
                ) : null}
              </View>
            );
          })}

          <Pressable
            onPress={() =>
              setIngredients((items) => [
                ...items,
                {
                  name: '',
                  quantity: '',
                  substituteName: '',
                  substituteQuantity: '',
                },
              ])
            }
            style={styles.addButton}
          >
            <View style={styles.mediaButtonContent}>
              <AppIcon
                name="plus"
                size={17}
                color="#28551D"
              />
              <Text style={styles.addText}>Adicionar ingrediente</Text>
            </View>
          </Pressable>

          <Text style={styles.sectionTitle}>Modo de preparo</Text>

          {steps.map((step, index) => (
            <View
              key={index}
              style={styles.row}
            >
              <View style={styles.rowField}>
                <Field
                  label={`PASSO ${index + 1}`}
                  placeholder="Descreva esta etapa"
                  multiline
                  numberOfLines={3}
                  value={step}
                  onChangeText={(value) =>
                    setSteps((items) =>
                      items.map((item, itemIndex) =>
                        itemIndex === index ? value : item,
                      ),
                    )
                  }
                  style={styles.smallMultiline}
                />
              </View>

              {steps.length > 1 ? (
                <Pressable
                  accessibilityLabel={`Remover passo ${index + 1}`}
                  onPress={() =>
                    setSteps((items) =>
                      items.filter(
                        (_, itemIndex) => itemIndex !== index,
                      ),
                    )
                  }
                  style={styles.removeButton}
                >
                  <AppIcon
                    name="x"
                    size={18}
                    color="#C9704D"
                  />
                </Pressable>
              ) : null}
            </View>
          ))}

          <Pressable
            onPress={() => setSteps((items) => [...items, ''])}
            style={styles.addButton}
          >
            <View style={styles.mediaButtonContent}>
              <AppIcon
                name="plus"
                size={17}
                color="#28551D"
              />
              <Text style={styles.addText}>Adicionar passo</Text>
            </View>
          </Pressable>

          <Text style={styles.sectionTitle}>
            Imagem, áudio e vídeo
          </Text>

          <View style={styles.mediaSection}>
            <Pressable
              onPress={chooseRecipeImage}
              style={styles.mediaButton}
            >
              <View style={styles.mediaButtonContent}>
                <AppIcon
                  name={image ? 'check' : 'image'}
                  size={18}
                  color="#28551D"
                />
                <Text style={styles.mediaButtonText}>
                  {image
                    ? 'Imagem selecionada · escolher outra'
                    : 'Escolher imagem do celular'}
                </Text>
              </View>
            </Pressable>

            {image ? (
              <Image
                source={{ uri: image.uri }}
                style={styles.imagePreview}
                resizeMode="cover"
              />
            ) : null}

            <Pressable
              onPress={toggleAudioRecording}
              style={styles.mediaButton}
            >
              <View style={styles.mediaButtonContent}>
                <AppIcon
                  name={
                    recordingState.isRecording
                      ? 'square'
                      : audio
                        ? 'check'
                        : 'mic'
                  }
                  size={18}
                  color="#28551D"
                />
                <Text style={styles.mediaButtonText}>
                  {recordingState.isRecording
                    ? 'Parar gravação de áudio'
                    : audio
                      ? 'Áudio gravado · gravar novamente'
                      : 'Gravar áudio da receita'}
                </Text>
              </View>
            </Pressable>

            {audio && !recordingState.isRecording ? (
              <Text style={styles.success}>
                Áudio pronto para anexar.
              </Text>
            ) : null}

            <Pressable
              onPress={captureVideo}
              style={styles.mediaButton}
            >
              <View style={styles.mediaButtonContent}>
                <AppIcon
                  name={video ? 'check' : 'video'}
                  size={18}
                  color="#28551D"
                />
                <Text style={styles.mediaButtonText}>
                  {video
                    ? 'Vídeo gravado · gravar novamente'
                    : 'Gravar vídeo da receita'}
                </Text>
              </View>
            </Pressable>

            {video ? (
              <Text style={styles.success}>
                Vídeo pronto para anexar.
              </Text>
            ) : null}
          </View>

          {error ? (
            <Text
              accessibilityRole="alert"
              style={styles.error}
            >
              {error}
            </Text>
          ) : null}

          <PrimaryButton
            label={
              submitting
                ? 'SALVANDO...'
                : editId
                  ? 'SALVAR ALTERAÇÕES'
                  : 'SALVAR RECEITA'
            }
            onPress={handleCreateRecipe}
            disabled={
              submitting ||
              loadingRecipe ||
              recordingState.isRecording
            }
          />
        </View>
      )}
    </AuthScreen>
  );
}
