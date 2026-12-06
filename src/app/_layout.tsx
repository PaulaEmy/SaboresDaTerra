
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Text, View } from 'react-native';

import { AppStateProvider, useAppState } from '@/components/app-state';
import { AppPreferencesProvider, useAppPreferences } from '@/services/app-preferences';

export default function RootLayout() {
  return (
    <AppPreferencesProvider>
      <AppStateProvider>
        <AppNavigator />
      </AppStateProvider>
    </AppPreferencesProvider>
  );
}

function AppNavigator() {
  const { isOnline } = useAppState();
  const { resolvedScheme, preferences } = useAppPreferences();

  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        style={resolvedScheme === 'dark' ? 'light' : 'dark'}
      />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      />

      {isOnline === false ? (
        <View
          accessibilityRole="alert"
          style={{
            position: 'absolute',
            top: Platform.OS === 'web' ? 8 : 40,
            left: 16,
            right: 16,
            minHeight: 44,
            borderRadius: 18,
            backgroundColor: preferences.highContrast ? '#FFFF00' : '#7A2E22',
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 12,
            zIndex: 20,
            borderWidth: preferences.highContrast ? 2 : 0,
            borderColor: preferences.highContrast ? '#FFFFFF' : 'transparent',
          }}
        >
          <Text
            style={{
              color: preferences.highContrast ? '#000000' : '#FFFFFF',
              fontSize: 13,
              fontWeight: '700',
            }}
          >
            Sem conexão — recursos online indisponíveis.
          </Text>
        </View>
      ) : null}
    </View>
  );
}
