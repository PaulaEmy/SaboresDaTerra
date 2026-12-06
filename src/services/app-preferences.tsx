
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  Appearance,
  useColorScheme as useSystemColorScheme,
  Platform,
} from 'react-native';

import * as SecureStore from 'expo-secure-store';

export type ThemePreference = 'automatic' | 'light' | 'dark';

export type AppPreferences = {
  theme: ThemePreference;
  accessibilityMode: boolean;
  highContrast: boolean;
};

type PreferencesContextType = {
  preferences: AppPreferences;
  updatePreferences: (patch: Partial<AppPreferences>) => Promise<void>;
  resolvedScheme: 'light' | 'dark';
};

const STORAGE_KEY = 'sabores-da-terra-app-preferences';

const defaults: AppPreferences = {
  theme: 'automatic',
  accessibilityMode: false,
  highContrast: false,
};

const PreferencesContext =
  createContext<PreferencesContextType | null>(null);

async function readPreferences(): Promise<AppPreferences> {
  try {
    let raw: string | null = null;

    if (Platform.OS === 'web') {
      raw = typeof localStorage !== 'undefined'
        ? localStorage.getItem(STORAGE_KEY)
        : null;
    } else {
      raw = await SecureStore.getItemAsync(STORAGE_KEY);
    }

    if (!raw) return defaults;

    const saved = JSON.parse(raw);

    return {
      theme: ['automatic', 'light', 'dark'].includes(saved.theme)
        ? saved.theme
        : defaults.theme,
      accessibilityMode:
        typeof saved.accessibilityMode === 'boolean'
          ? saved.accessibilityMode
          : defaults.accessibilityMode,
      highContrast:
        typeof saved.highContrast === 'boolean'
          ? saved.highContrast
          : defaults.highContrast,
    };
  } catch (error) {
    console.warn('Erro ao carregar preferências:', error);
    return defaults;
  }
}

async function persistPreferences(value: AppPreferences) {
  const raw = JSON.stringify(value);

  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, raw);
    }
    return;
  }

  await SecureStore.setItemAsync(STORAGE_KEY, raw);
}

export function AppPreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const systemScheme = useSystemColorScheme() ?? 'light';

  const [preferences, setPreferences] =
    useState<AppPreferences>(defaults);

  const [loaded, setLoaded] = useState(false);

  const [clock, setClock] = useState(() => new Date());

  // Carrega as preferências salvas.
  useEffect(() => {
    let active = true;

    readPreferences().then((value) => {
      if (active) {
        setPreferences(value);
        setLoaded(true);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  // Atualiza o horário para o tema automático.
  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date());
    }, 60_000);

    return () => clearInterval(timer);
  }, []);

  // Define o tema que será utilizado.
  const resolvedScheme = useMemo<'light' | 'dark'>(() => {
    if (preferences.theme === 'light') return 'light';

    if (preferences.theme === 'dark') return 'dark';

    const hour = clock.getHours();

    return hour >= 18 || hour < 6
      ? 'dark'
      : 'light';
  }, [preferences.theme, clock]);

  // Aplica o tema globalmente.
  useEffect(() => {
    Appearance.setColorScheme(resolvedScheme);
  }, [resolvedScheme]);

  // Atualiza e salva as preferências.
  async function updatePreferences(
    patch: Partial<AppPreferences>
  ) {
    const next = {
      ...preferences,
      ...patch,
    };

    setPreferences(next);

    try {
      await persistPreferences(next);
    } catch (error) {
      console.error('Erro ao salvar preferências:', error);

      setPreferences(preferences);

      throw new Error(
        'Não foi possível salvar as preferências do aplicativo.'
      );
    }
  }

  const value = useMemo(
    () => ({
      preferences,
      updatePreferences,
      resolvedScheme,
    }),
    [preferences, resolvedScheme]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {loaded ? children : null}
    </PreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const context = useContext(PreferencesContext);

  if (!context) {
    throw new Error(
      'useAppPreferences deve ser usado dentro de AppPreferencesProvider.'
    );
  }

  return context;
}
