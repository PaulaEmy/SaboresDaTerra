
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import type React from 'react';
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

import { useAppState } from '@/components/app-state';
import { AppIcon } from '@/components/app-icon';
import { useTheme } from '@/hooks/use-theme';
import { shoppingStyles as styles } from '@/styles/shopping.styles';
import { Fonts } from '@/constants/theme';

export default function ShoppingListScreen() {
  const theme = useTheme();

  const {
    user,
    shoppingItems,
    addIngredient,
    setShoppingItemCompleted,
    removeShoppingItem,
  } = useAppState();

  const [newItem, setNewItem] = useState('');
  const [error, setError] = useState('');
  const [exportMenuVisible, setExportMenuVisible] = useState(false);

  const shoppingExportRef = useRef<React.ElementRef<typeof View>>(null);

  const menuAnimation = useRef(new Animated.Value(0)).current;

  const arrowRotation = menuAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  function toggleExportMenu() {
    setError('');

    if (exportMenuVisible) {
      Animated.timing(menuAnimation, {
        toValue: 0,
        duration: 180,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) {
          setExportMenuVisible(false);
        }
      });
    } else {
      menuAnimation.setValue(0);
      setExportMenuVisible(true);

      requestAnimationFrame(() => {
        Animated.timing(menuAnimation, {
          toValue: 1,
          duration: 250,
          easing: Easing.out(Easing.back(1.3)),
          useNativeDriver: true,
        }).start();
      });
    }
  }

  function closeExportMenu() {
    Animated.timing(menuAnimation, {
      toValue: 0,
      duration: 180,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setExportMenuVisible(false);
      }
    });
  }

  async function handleAddItem() {
    if (!newItem.trim()) {
      setError('Digite o nome de um ingrediente.');
      return;
    }

    setError('');

    try {
      await addIngredient(newItem.trim());
      setNewItem('');
    } catch (addError) {
      setError(
        addError instanceof Error
          ? addError.message
          : 'Não foi possível adicionar o item.',
      );
    }
  }

  async function handleExportText() {
    closeExportMenu();

    if (!shoppingItems.length) {
      setError('Adicione pelo menos um item antes de exportar.');
      return;
    }

    try {
      const text = [
        'Lista de compras - Sabores da Terra',
        '',
        ...shoppingItems.map(
          (item) => `${item.completed ? '[x]' : '[ ]'} ${item.name}`,
        ),
      ].join('\n');

      const fileUri = `${FileSystem.cacheDirectory}lista-de-compras.txt`;

      await FileSystem.writeAsStringAsync(fileUri, text, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      const sharingAvailable = await Sharing.isAvailableAsync();

      if (!sharingAvailable) {
        setError('O compartilhamento não está disponível neste dispositivo.');
        return;
      }

      await Sharing.shareAsync(fileUri, {
        mimeType: 'text/plain',
        dialogTitle: 'Exportar lista de compras',
      });

      setError('');
    } catch (exportError) {
      setError(
        exportError instanceof Error
          ? exportError.message
          : 'Não foi possível exportar o arquivo de texto.',
      );
    }
  }

  async function handleExportImage() {
    closeExportMenu();

    if (!shoppingItems.length) {
      setError('Adicione pelo menos um item antes de exportar.');
      return;
    }

    if (!shoppingExportRef.current) {
      setError('Não foi possível preparar a imagem da lista.');
      return;
    }

    try {
      const imageUri = await captureRef(shoppingExportRef.current, {
        format: 'png',
        quality: 1,
      });

      const sharingAvailable = await Sharing.isAvailableAsync();

      if (!sharingAvailable) {
        setError('O compartilhamento não está disponível neste dispositivo.');
        return;
      }

      await Sharing.shareAsync(imageUri, {
        mimeType: 'image/png',
        dialogTitle: 'Exportar lista como imagem',
      });

      setError('');
    } catch (exportError) {
      setError(
        exportError instanceof Error
          ? exportError.message
          : 'Não foi possível gerar a imagem da lista.',
      );
    }
  }

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <SafeAreaView
        style={[
          styles.safeArea,
          {
            backgroundColor: theme.background,
          },
        ]}
        edges={['top', 'bottom']}
      >
        {/* Cabeçalho */}
        <View
          style={[
            styles.header,
            {
              backgroundColor: theme.background,
              borderBottomColor: theme.border,
            },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            accessibilityHint="Retorna à tela anterior"
            onPress={() => router.back()}
            style={[
              styles.backButton,
              {
                backgroundColor: theme.backgroundElement,
                borderColor: theme.border,
                borderWidth: theme.highContrast ? 2 : 1,
              },
            ]}
          >
            <AppIcon name="arrow-left" size={20} color={theme.text} />
          </Pressable>

          <Text
            style={[
              styles.title,
              {
                color: theme.text,
              },
            ]}
          >
            Lista de compras
          </Text>
        </View>

        <ScrollView
          style={[
            styles.listScroll,
            {
              backgroundColor: theme.background,
            },
          ]}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Aviso para visitantes */}
          {!user ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Entrar ou criar uma conta"
              accessibilityHint="Abre a tela de login"
              onPress={() => router.push('/login')}
              style={{
                backgroundColor: theme.backgroundElement,
                borderColor: theme.border,
                borderWidth: theme.highContrast ? 2 : 1,
                borderRadius: 12,
                padding: 14,
              }}
            >
              <Text
                style={{
                  color: theme.text,
                  fontFamily: Fonts.sans,
                  fontSize: 14,
                }}
              >
                Entre ou crie uma conta para criar e gerenciar sua lista
                de compras.
              </Text>
            </Pressable>
          ) : null}

          {/* Área da lista usada para gerar a imagem */}
          <View
            ref={shoppingExportRef}
            collapsable={false}
            style={{
              width: '100%',
              backgroundColor: theme.background,
              paddingVertical: 8,
            }}
          >
            <Text
              style={{
                color: theme.text,
                fontFamily: Fonts.serif,
                fontSize: 22,
                fontWeight: '700',
                marginBottom: 12,
              }}
            >
              Sabores da Terra
            </Text>

            {/* Itens da lista */}
            {shoppingItems.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.item,
                  {
                    backgroundColor: theme.backgroundElement,
                    borderColor: theme.border,
                    borderWidth: theme.highContrast ? 2 : 1,
                    marginBottom: 12,
                  },
                ]}
              >
                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityLabel={`Marcar ${item.name} como ${
                    item.completed ? 'não comprado' : 'comprado'
                  }`}
                  accessibilityState={{
                    checked: item.completed,
                  }}
                  onPress={() =>
                    void setShoppingItemCompleted(item.id, !item.completed)
                  }
                  style={[
                    styles.checkbox,
                    {
                      width: 27,
                      height: 27,
                      minWidth: 27,
                      flexShrink: 0,
                      alignItems: 'center',
                      justifyContent: 'center',
                      alignSelf: 'center',
                      borderColor: theme.primary,
                      backgroundColor: theme.background,
                    },
                    item.completed && {
                      backgroundColor: theme.primary,
                      borderColor: theme.primary,
                    },
                  ]}
                >
                  {item.completed ? (
                    <AppIcon
                      name="check"
                      size={16}
                      color={theme.buttonText}
                    />
                  ) : null}
                </Pressable>

                <Text
                  style={[
                    styles.itemText,
                    {
                      color: theme.text,
                    },
                    item.completed && styles.itemTextCompleted,
                    item.completed && {
                      color: theme.textSecondary,
                    },
                  ]}
                >
                  {item.name}
                </Text>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Remover ${item.name}`}
                  accessibilityHint="Remove este ingrediente da lista"
                  onPress={() => void removeShoppingItem(item.id)}
                  hitSlop={8}
                >
                  <AppIcon
                    name="x"
                    size={18}
                    color={theme.textSecondary}
                  />
                </Pressable>
              </View>
            ))}
          </View>

          {/* Mensagens */}
          {error ? (
            <Text
              accessibilityRole="alert"
              style={[
                styles.error,
                {
                  color: theme.text,
                  backgroundColor: theme.backgroundElement,
                  borderColor: theme.border,
                  borderWidth: theme.highContrast ? 2 : 1,
                },
              ]}
            >
              {error}
            </Text>
          ) : null}

          {/* Adicionar ingrediente */}
          {user ? (
            <View style={styles.addRow}>
              <TextInput
                value={newItem}
                onChangeText={setNewItem}
                onSubmitEditing={() => void handleAddItem()}
                placeholder="Adicionar item..."
                placeholderTextColor={theme.textSecondary}
                returnKeyType="done"
                accessibilityLabel="Nome do ingrediente"
                accessibilityHint="Digite o ingrediente que deseja adicionar"
                underlineColorAndroid="transparent"
                selectionColor={theme.primary}
                style={[
                  styles.addInput,
                  {
                    color: theme.text,
                    backgroundColor: theme.backgroundElement,
                    borderColor: theme.border,
                    borderWidth: theme.highContrast ? 2 : 1,
                  },
                ]}
              />

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Adicionar ingrediente"
                accessibilityHint="Adiciona o ingrediente à lista"
                style={[
                  styles.addButton,
                  {
                    backgroundColor: theme.primary,
                    borderColor: theme.border,
                    borderWidth: theme.highContrast ? 2 : 0,
                  },
                ]}
                onPress={() => void handleAddItem()}
              >
                <AppIcon
                  name="plus"
                  size={22}
                  color={theme.buttonText}
                />
              </Pressable>
            </View>
          ) : null}
        </ScrollView>

        {/* Botão de exportação e menu animado */}
        {user ? (
          <View
            style={{
              paddingHorizontal: 16,
              paddingTop: 10,
              paddingBottom: 12,
              backgroundColor: theme.background,
            }}
          >
            {exportMenuVisible ? (
              <Animated.View
                style={{
                  backgroundColor: theme.backgroundElement,
                  borderColor: theme.border,
                  borderWidth: theme.highContrast ? 2 : 1,
                  borderRadius: 18,
                  padding: 10,
                  marginBottom: 12,
                  opacity: menuAnimation,
                  transform: [
                    {
                      translateY: menuAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [14, 0],
                      }),
                    },
                    {
                      scale: menuAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.96, 1],
                      }),
                    },
                  ],
                  elevation: 4,
                }}
              >
                <Text
                  style={{
                    color: theme.textSecondary,
                    fontFamily: Fonts.sans,
                    fontSize: 11,
                    fontWeight: '700',
                    letterSpacing: 1,
                    paddingHorizontal: 10,
                    paddingTop: 8,
                    paddingBottom: 12,
                  }}
                >
                  ESCOLHA O FORMATO
                </Text>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Exportar como arquivo de texto"
                  onPress={() => void handleExportText()}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 13,
                    borderRadius: 12,
                    gap: 13,
                    backgroundColor: pressed
                      ? theme.backgroundSelected
                      : 'transparent',
                  })}
                >
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 13,
                      backgroundColor: theme.backgroundSelected,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <AppIcon
                      name="download"
                      size={20}
                      color={theme.primary}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        color: theme.text,
                        fontFamily: Fonts.sans,
                        fontSize: 14,
                        fontWeight: '700',
                      }}
                    >
                      Arquivo de texto
                    </Text>
                    <Text
                      style={{
                        color: theme.textSecondary,
                        fontFamily: Fonts.sans,
                        fontSize: 12,
                        marginTop: 3,
                      }}
                    >
                      Salvar lista no formato TXT
                    </Text>
                  </View>
                </Pressable>

                <View
                  style={{
                    height: 1,
                    backgroundColor: theme.border,
                    marginHorizontal: 10,
                    opacity: 0.6,
                  }}
                />

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Exportar como imagem"
                  onPress={() => void handleExportImage()}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 13,
                    borderRadius: 12,
                    gap: 13,
                    backgroundColor: pressed
                      ? theme.backgroundSelected
                      : 'transparent',
                  })}
                >
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 13,
                      backgroundColor: theme.backgroundSelected,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <AppIcon
                      name="image"
                      size={20}
                      color={theme.primary}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        color: theme.text,
                        fontFamily: Fonts.sans,
                        fontSize: 14,
                        fontWeight: '700',
                      }}
                    >
                      Imagem
                    </Text>
                    <Text
                      style={{
                        color: theme.textSecondary,
                        fontFamily: Fonts.sans,
                        fontSize: 12,
                        marginTop: 3,
                      }}
                    >
                      Compartilhar lista no formato PNG
                    </Text>
                  </View>
                </Pressable>
              </Animated.View>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Exportar lista de compras"
              accessibilityHint={
                exportMenuVisible
                  ? 'Fecha as opções de exportação'
                  : 'Abre as opções de formato para exportar a lista'
              }
              accessibilityState={{
                expanded: exportMenuVisible,
              }}
              onPress={toggleExportMenu}
              style={({ pressed }) => [
                styles.exportButton,
                {
                  backgroundColor: theme.primary,
                  borderColor: theme.border,
                  borderWidth: theme.highContrast ? 2 : 0,
                  opacity: pressed ? 0.85 : 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                },
              ]}
            >
              <AppIcon
                name="download"
                size={19}
                color={theme.buttonText}
              />

              <Text
                style={[
                  styles.exportText,
                  {
                    color: theme.buttonText,
                  },
                ]}
              >
                Exportar
              </Text>

              <Animated.Text
                style={{
                  color: theme.buttonText,
                  fontSize: 22,
                  fontWeight: '600',
                  lineHeight: 24,
                  transform: [{ rotate: arrowRotation }],
                }}
              >
                ⌄
              </Animated.Text>
            </Pressable>
          </View>
        ) : null}
      </SafeAreaView>
    </View>
  );
}
