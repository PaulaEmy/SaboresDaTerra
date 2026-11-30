import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Switch, Text, View } from 'react-native';

import { AuthHeader, AuthScreen, Field, PrimaryButton } from '@/components/auth-ui';
import { useAppState } from '@/components/app-state';
import { changePassword } from '@/services/auth-api';
import { useAppPreferences, type ThemePreference } from '@/services/app-preferences';
import { profileStyles as styles } from '@/styles/profile.styles';

export default function SettingsScreen() {
  const { user } = useAppState();
  const { preferences, updatePreferences, resolvedScheme } = useAppPreferences();
  const [preferenceError, setPreferenceError] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
      const result = await changePassword(currentPassword, newPassword);
      setMessage(result.message);
      setCurrentPassword('');
      setNewPassword('');
      setPasswordConfirmation('');
    } catch (changeError) {
      setError(changeError instanceof Error ? changeError.message : 'Não foi possível alterar a senha.');
    } finally {
      setSubmitting(false);
    }
  }

  async function savePreference(patch: Partial<{ theme: ThemePreference; accessibilityMode: boolean; highContrast: boolean }>) {
    setPreferenceError('');
    try {
      await updatePreferences(patch);
    } catch (saveError) {
      setPreferenceError(saveError instanceof Error ? saveError.message : 'Falha ao salvar preferência.');
    }
  }

  const themeOptions: { value: ThemePreference; label: string }[] = [
    { value: 'automatic', label: 'Automático (horário)' },
    { value: 'light', label: 'Claro' },
    { value: 'dark', label: 'Noturno' },
  ];

  return (
    <AuthScreen>
      <AuthHeader title="Configurações" />
      <View style={styles.settingsContent}>
        <Text style={styles.settingsTitle}>Aparência e acessibilidade</Text>
        <Text style={styles.settingsDescription}>Tema atual: {resolvedScheme === 'dark' ? 'noturno' : 'claro'}. No modo automático, o tema escuro é aplicado a partir das 18h e o claro durante o dia.</Text>
        <View style={{ gap: 8 }}>
          {themeOptions.map((option) => (
            <Pressable key={option.value} accessibilityRole="radio" accessibilityState={{ checked: preferences.theme === option.value }} onPress={() => void savePreference({ theme: option.value })} style={{ minHeight: 44, borderRadius: 12, borderWidth: 1, borderColor: preferences.theme === option.value ? '#28551D' : '#A7ACA2', paddingHorizontal: 12, justifyContent: 'center' }}>
              <Text style={{ color: resolvedScheme === 'dark' ? '#F6F4ED' : '#20251F', fontWeight: preferences.theme === option.value ? '700' : '400' }}>{preferences.theme === option.value ? '● ' : '○ '}{option.label}</Text>
            </Pressable>
          ))}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 10 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.settingsTitle}>Acessibilidade</Text>
            <Text style={styles.settingsDescription}>Ativa orientações acessíveis e reforça o suporte ao leitor de tela do Android.</Text>
          </View>
          <Switch value={preferences.accessibilityMode} onValueChange={(value) => void savePreference({ accessibilityMode: value })} accessibilityLabel="Ativar modo de acessibilidade" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 10 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.settingsTitle}>Alto contraste</Text>
            <Text style={styles.settingsDescription}>Usa combinações de texto e fundo com contraste reforçado nas telas que suportam o tema.</Text>
          </View>
          <Switch value={preferences.highContrast} onValueChange={(value) => void savePreference({ highContrast: value })} accessibilityLabel="Ativar alto contraste" />
        </View>
        {preferenceError ? <Text accessibilityRole="alert" style={styles.errorText}>{preferenceError}</Text> : null}
      </View>
      {!user ? (
        <View style={styles.settingsContent}>
          <Text style={styles.settingsDescription}>Entre ou crie uma conta para acessar as configurações.</Text>
          <PrimaryButton label="ENTRAR" onPress={() => router.replace('/login')} />
        </View>
      ) : (
      <View style={styles.settingsContent}>
        <Text style={styles.settingsTitle}>Segurança</Text>
        <Text style={styles.settingsDescription}>Altere a senha da sua conta.</Text>
        <Field label="SENHA ATUAL" placeholder="Sua senha atual" secureTextEntry autoComplete="current-password" value={currentPassword} onChangeText={setCurrentPassword} />
        <Field label="NOVA SENHA" placeholder="Mínimo de 8 caracteres" secureTextEntry autoComplete="new-password" value={newPassword} onChangeText={setNewPassword} />
        <Field label="CONFIRMAR NOVA SENHA" placeholder="Repita a nova senha" secureTextEntry autoComplete="new-password" value={passwordConfirmation} onChangeText={setPasswordConfirmation} />
        {error ? <Text accessibilityRole="alert" style={styles.errorText}>{error}</Text> : null}
        {message ? <Text accessibilityRole="alert" style={styles.successText}>{message}</Text> : null}
        <PrimaryButton label={submitting ? 'SALVANDO...' : 'ALTERAR SENHA'} onPress={handlePasswordChange} disabled={submitting} />
      </View>
      )}
    </AuthScreen>
  );
}