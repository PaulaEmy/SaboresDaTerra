import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Switch, Text, View } from 'react-native';

import {
  AuthHeader,
  AuthScreen,
  Field,
  PrimaryButton,
} from '@/components/auth-ui';

import { useAppState } from '@/components/app-state';
import { useTheme } from '@/hooks/use-theme';
import { changePassword } from '@/services/auth-api';

import {
  useAppPreferences,
  type ThemePreference,
} from '@/services/app-preferences';

import { profileStyles as styles } from '@/styles/profile.styles';

export default function SettingsScreen() {
  const { user } = useAppState();

  const {
    preferences,
    updatePreferences,
    resolvedScheme,
  } = useAppPreferences();

  const colors = useTheme();

  const [preferenceError, setPreferenceError] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const borderWidth = colors.highContrast ? 2 : 1;

  async function handlePasswordChange() {
    if (submitting) return;

    if (newPassword !== passwordConfirmation) {
      setError('As novas senhas não coincidem.');
      setMessage('');
      return;
    }

    setError('');
    setMessage('');
    setSubmitting(true);

    try {
      const result = await changePassword(
        currentPassword,
        newPassword,
      );

      setMessage(result.message);

      setCurrentPassword('');
      setNewPassword('');
      setPasswordConfirmation('');
    } catch (changeError) {
      setError(
        changeError instanceof Error
          ? changeError.message
          : 'Não foi possível alterar a senha.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function savePreference(
    patch: Partial<{
      theme: ThemePreference;
      accessibilityMode: boolean;
      highContrast: boolean;
    }>,
  ) {
    setPreferenceError('');

    try {
      await updatePreferences(patch);
    } catch (saveError) {
      setPreferenceError(
        saveError instanceof Error
          ? saveError.message
          : 'Falha ao salvar preferência.',
      );
    }
  }

  const themeOptions: {
    value: ThemePreference;
    label: string;
  }[] = [
    { value: 'automatic', label: 'Automático (horário)' },
    { value: 'light', label: 'Claro' },
    { value: 'dark', label: 'Noturno' },
  ];

  const isHighContrast = colors.highContrast;

  const titleStyle = {
    color: colors.text,
    fontWeight: '700' as const,
  };

  const descriptionStyle = {
    color: colors.textSecondary,
  };

  const borderColor = colors.border;

  const optionStyle = (selected: boolean) => ({
    minHeight: 52,
    borderRadius: 12,
    borderWidth: selected || isHighContrast ? 2 : 1,
    borderColor: selected ? colors.primary : borderColor,
    backgroundColor: selected
      ? colors.backgroundSelected
      : colors.backgroundElement,
    paddingHorizontal: 12,
    justifyContent: 'center' as const,
  });

  const switchTrackColor = isHighContrast
    ? colors.primary
    : colors.primary;

  return (
    <AuthScreen>
      <AuthHeader title="Configurações" />

      <View
        style={[
          styles.settingsContent,
          {
            backgroundColor: colors.backgroundElement,
            borderColor,
            borderWidth: isHighContrast ? 2 : 0,
          },
        ]}
      >
        <Text
          style={[styles.settingsTitle, titleStyle]}
          accessibilityRole="header"
        >
          Aparência e acessibilidade
        </Text>

        <Text style={[styles.settingsDescription, descriptionStyle]}>
          Tema atual: {resolvedScheme === 'dark' ? 'noturno' : 'claro'}.
          No modo automático, o tema escuro é aplicado a partir das 18h
          e o claro durante o dia.
        </Text>

        <View style={{ gap: 8 }}>
          {themeOptions.map((option) => {
            const selected = preferences.theme === option.value;

            return (
              <Pressable
                key={option.value}
                accessibilityRole="radio"
                accessibilityLabel={`Tema ${option.label}`}
                accessibilityState={{ checked: selected }}
                onPress={() =>
                  void savePreference({ theme: option.value })
                }
                style={optionStyle(selected)}
              >
                <Text
                  style={{
                    color: colors.text,
                    fontWeight: selected ? '700' : '400',
                  }}
                >
                  {selected ? '● ' : '○ '}
                  {option.label}
                  {selected ? ', selecionado' : ''}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            paddingVertical: 14,
          }}
        >
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            paddingVertical: 14,
          }}
        >
          <View style={{ flex: 1 }}>
            <Text
              style={[styles.settingsTitle, titleStyle]}
              accessibilityRole="header"
            >
              Alto contraste
            </Text>

            <Text style={[styles.settingsDescription, descriptionStyle]}>
              Reforça o contraste entre textos, fundos e elementos
              interativos.
            </Text>
          </View>

          <Switch
            value={preferences.highContrast}
            onValueChange={(value) =>
              void savePreference({ highContrast: value })
            }
            accessibilityRole="switch"
            accessibilityLabel="Alto contraste"
            accessibilityHint="Ativa ou desativa a paleta de alto contraste."
            accessibilityState={{
              checked: preferences.highContrast,
            }}
            trackColor={{
              false: colors.border,
              true: colors.primary,
            }}
            thumbColor={colors.buttonText}
          />
        </View>

        {preferenceError ? (
          <Text
            accessibilityRole="alert"
            style={{
              color: colors.text,
              backgroundColor: colors.backgroundSelected,
              borderColor,
              borderWidth,
              borderRadius: 8,
              padding: 10,
            }}
          >
            {preferenceError}
          </Text>
        ) : null}
      </View>

      {!user ? (
        <View
          style={[
            styles.settingsContent,
            {
              backgroundColor: colors.backgroundElement,
              borderColor,
              borderWidth: isHighContrast ? 2 : 0,
            },
          ]}
        >
          <Text style={[styles.settingsDescription, descriptionStyle]}>
            Entre ou crie uma conta para acessar as configurações.
          </Text>

          <PrimaryButton
            label="ENTRAR"
            onPress={() => router.replace('/login')}
          />
        </View>
      ) : (
        <View
          style={[
            styles.settingsContent,
            {
              backgroundColor: colors.backgroundElement,
              borderColor,
              borderWidth: isHighContrast ? 2 : 0,
            },
          ]}
        >
          <Text
            style={[styles.settingsTitle, titleStyle]}
            accessibilityRole="header"
          >
            Segurança
          </Text>

          <Text style={[styles.settingsDescription, descriptionStyle]}>
            Altere a senha da sua conta.
          </Text>

          <Field
            label="SENHA ATUAL"
            placeholder="Sua senha atual"
            secureTextEntry
            autoComplete="current-password"
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />

          <Field
            label="NOVA SENHA"
            placeholder="Mínimo de 8 caracteres"
            secureTextEntry
            autoComplete="new-password"
            value={newPassword}
            onChangeText={setNewPassword}
          />

          <Field
            label="CONFIRMAR NOVA SENHA"
            placeholder="Repita a nova senha"
            secureTextEntry
            autoComplete="new-password"
            value={passwordConfirmation}
            onChangeText={setPasswordConfirmation}
          />

          {error ? (
            <Text
              accessibilityRole="alert"
              style={{
                color: colors.text,
                backgroundColor: colors.backgroundSelected,
                borderColor,
                borderWidth,
                borderRadius: 8,
                padding: 10,
              }}
            >
              {error}
            </Text>
          ) : null}

          {message ? (
            <Text
              accessibilityRole="status"
              style={{
                color: colors.text,
                backgroundColor: colors.backgroundSelected,
                borderColor,
                borderWidth,
                borderRadius: 8,
                padding: 10,
              }}
            >
              {message}
            </Text>
          ) : null}

          <PrimaryButton
            label={submitting ? 'SALVANDO...' : 'ALTERAR SENHA'}
            onPress={handlePasswordChange}
            disabled={submitting}
          />
        </View>
      )}
    </AuthScreen>
  );
}