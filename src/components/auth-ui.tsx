
import { router } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/app-icon';
import { useTheme } from '@/hooks/use-theme';
import { authUiStyles } from '@/styles/auth-ui.styles';

export function AuthScreen({ children }: { children: React.ReactNode }) {
  const theme = useTheme();

  return (
    <View style={[authUiStyles.screen, { backgroundColor: theme.background }]}>
      <SafeAreaView
        style={[authUiStyles.safeArea, { backgroundColor: theme.background }]}
        edges={['top', 'bottom']}
      >
        <KeyboardAvoidingView
          style={authUiStyles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={authUiStyles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

export function AuthHeader({ title }: { title: string }) {
  const theme = useTheme();

  return (
    <View
      style={[
        authUiStyles.header,
        { backgroundColor: theme.background },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Voltar"
        onPress={() => router.back()}
        style={authUiStyles.backButton}
      >
        <AppIcon
          name="arrow-left"
          size={20}
          color={theme.text}
        />
      </Pressable>

      <Text style={[authUiStyles.headerTitle, { color: theme.text }]}>
        {title}
      </Text>
    </View>
  );
}



export function Field({
  label,
  ...props
}: TextInputProps & { label: string }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const theme = useTheme();
  const isPassword = Boolean(props.secureTextEntry);

  return (
    <View style={authUiStyles.fieldGroup}>
      <Text style={[authUiStyles.label, { color: theme.text }]}>
        {label}
      </Text>

      <View
        style={[
          authUiStyles.inputWrapper,
          {
            backgroundColor: theme.background,
            borderColor: theme.border,
            borderWidth: theme.highContrast ? 2 : 1,
          },
        ]}
      >
        <TextInput
          {...props}
          secureTextEntry={
            isPassword ? !passwordVisible : props.secureTextEntry
          }
          placeholderTextColor={theme.textSecondary}
          selectionColor={theme.primary}
          underlineColorAndroid="transparent"
          accessibilityLabel={props.accessibilityLabel ?? label}
          style={[
            authUiStyles.input,
            {
              color: theme.text,
              backgroundColor: theme.backgroundElement,
              borderWidth: 0,
              elevation: 0,
            },
            isPassword && authUiStyles.inputWithToggle,
          ]}
          autoCapitalize={props.autoCapitalize ?? 'none'}
        />

        {isPassword && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              passwordVisible ? 'Ocultar senha' : 'Mostrar senha'
            }
            accessibilityState={{ expanded: passwordVisible }}
            onPress={() => setPasswordVisible((visible) => !visible)}
            style={authUiStyles.passwordToggle}
          >
            <Text
              style={[
                authUiStyles.passwordToggleText,
                { color: theme.primary },
              ]}
            >
              {passwordVisible ? 'Ocultar' : 'Mostrar'}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        authUiStyles.primaryButton,
        {
          backgroundColor: theme.highContrast ? theme.primary : '#28551D',
          borderColor: theme.highContrast ? theme.border : '#28551D',
          borderWidth: theme.highContrast ? 2 : 0,
        },
        pressed && authUiStyles.pressed,
        disabled && { opacity: 0.55 },
      ]}
    >
      <Text
        style={[
          authUiStyles.primaryButtonLabel,
          {
            color: theme.highContrast ? theme.buttonText : '#FFFFFF',
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function InlineLink({
  label,
  onPress,
  light = false,
}: {
  label: string;
  onPress: () => void;
  light?: boolean;
}) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onPress={onPress}
      style={authUiStyles.inlineLinkPressable}
    >
      <Text
        style={[
          authUiStyles.inlineLink,
          {
            color: theme.highContrast
              ? theme.primary
              : light
                ? '#FFFFFF'
                : '#28551D',
            textDecorationLine: 'underline',
          },
          light && !theme.highContrast && authUiStyles.inlineLinkLight,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
