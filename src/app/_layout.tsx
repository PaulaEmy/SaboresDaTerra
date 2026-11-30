import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Text, View } from 'react-native';

import { AppStateProvider, useAppState } from '@/components/app-state';
import { AppPreferencesProvider, useAppPreferences } from '@/services/app-preferences';

export default function RootLayout() {
  return (
    <AppPreferencesProvider>
      <AppStateProvider>
        <RootContent />
      </AppStateProvider>
    </AppPreferencesProvider>
  );
}

function RootContent() {
  const { resolvedScheme } = useAppPreferences();
  return <><StatusBar style={resolvedScheme === 'dark' ? 'light' : 'dark'} /><AppNavigator /></>;
}

function AppNavigator() {
  const { isOnline } = useAppState();

  return (
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
      {isOnline === false ? (
        <View accessibilityRole="alert" style={{ position: 'absolute', top: Platform.OS === 'web' ? 8 : 40, left: 16, right: 16, minHeight: 34, borderRadius: 18, backgroundColor: '#7A2E22', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12, zIndex: 20 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>Sem conexão — recursos online indisponíveis.</Text>
        </View>
      ) : null}
    </View>
  );
}
