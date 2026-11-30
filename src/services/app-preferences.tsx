import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Appearance, useColorScheme as useSystemColorScheme } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

export type ThemePreference = 'automatic' | 'light' | 'dark';
export type AppPreferences = {
  theme: ThemePreference;
  accessibilityMode: boolean;
  highContrast: boolean;
};
const STORAGE_KEY = 'sabores-da-terra-app-preferences';
const defaults: AppPreferences = { theme: 'automatic', accessibilityMode: false, highContrast: false };
const PreferencesContext = createContext<{
  preferences: AppPreferences;
  updatePreferences: (patch: Partial<AppPreferences>) => Promise<void>;
  resolvedScheme: 'light' | 'dark';
} | null>(null);

async function readPreferences(): Promise<AppPreferences> {
  try {
    const raw = Platform.OS === 'web'
      ? localStorage.getItem(STORAGE_KEY)
      : await SecureStore.getItemAsync(STORAGE_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}
async function persistPreferences(value: AppPreferences) {
  const raw = JSON.stringify(value);
  if (Platform.OS === 'web') localStorage.setItem(STORAGE_KEY, raw);
  else await SecureStore.setItemAsync(STORAGE_KEY, raw);
}

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const systemScheme = useSystemColorScheme() ?? 'light';
  const [preferences, setPreferences] = useState(defaults);
  const [loaded, setLoaded] = useState(false);
  const [clock, setClock] = useState(() => new Date());

  useEffect(() => {
    let active = true;
    void readPreferences().then((value) => {
      if (active) { setPreferences(value); setLoaded(true); }
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const resolvedScheme = useMemo<'light' | 'dark'>(() => {
    if (preferences.theme === 'light' || preferences.theme === 'dark') return preferences.theme;
    const hour = clock.getHours();
    return hour >= 18 || hour < 6 ? 'dark' : systemScheme;
  }, [preferences.theme, clock, systemScheme]);

  useEffect(() => {
    Appearance.setColorScheme(resolvedScheme);
  }, [resolvedScheme]);

  async function updatePreferences(patch: Partial<AppPreferences>) {
    const next = { ...preferences, ...patch };
    setPreferences(next);
    try { await persistPreferences(next); }
    catch { throw new Error('Não foi possível salvar as preferências do aplicativo.'); }
  }

  const value = useMemo(() => ({ preferences, updatePreferences, resolvedScheme }), [preferences, resolvedScheme]);
  return <PreferencesContext.Provider value={value}>{loaded ? children : children}</PreferencesContext.Provider>;
}

export function useAppPreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('useAppPreferences deve ser usado dentro de AppPreferencesProvider.');
  return context;
}
