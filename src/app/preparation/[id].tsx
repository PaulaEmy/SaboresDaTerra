import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Platform, Pressable, Text, TextInput, Vibration, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { getRecipe, type Recipe } from '@/services/auth-api';
import { preparationStyles as styles } from '@/styles/preparation.styles';

export default function PreparationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAppState();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [timerMinutes, setTimerMinutes] = useState('5');
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState('');
  const endTime = useRef<number | null>(null);
  const intervalId = useRef<ReturnType<typeof setInterval> | null>(null);

  const finishTimer = useCallback(() => {
    endTime.current = null;
    if (intervalId.current) clearInterval(intervalId.current);
    intervalId.current = null;
    setIsRunning(false);
    setRemainingSeconds(0);
    setMessage('Tempo encerrado! Confira o preparo antes de continuar.');
    if (Platform.OS !== 'web') {
      Vibration.vibrate([0, 350, 180, 350]);
      Alert.alert('Temporizador encerrado', 'Confira o preparo antes de continuar.');
    }
  }, []);

  useEffect(() => {
    let active = true;
    getRecipe(id, user?.id)
      .then((loadedRecipe) => { if (active) setRecipe(loadedRecipe); })
      .catch((error: unknown) => { if (active) setMessage(error instanceof Error ? error.message : 'Não foi possível carregar a receita.'); });
    return () => { active = false; };
  }, [id, user?.id]);

  useEffect(() => {
    if (!isRunning || endTime.current === null) return undefined;
    intervalId.current = setInterval(() => {
      const deadline = endTime.current;
      if (deadline === null) return;
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemainingSeconds(seconds);
      if (seconds === 0) finishTimer();
    }, 250);
    return () => {
      if (intervalId.current) clearInterval(intervalId.current);
      intervalId.current = null;
    };
  }, [finishTimer, isRunning]);

  function startTimer() {
    const seconds = remainingSeconds > 0 ? remainingSeconds : Number(timerMinutes) * 60;
    if (!Number.isInteger(seconds) || seconds < 60 || seconds > 180 * 60) {
      setMessage('Defina um temporizador entre 1 e 180 minutos.');
      return;
    }
    setMessage('');
    endTime.current = Date.now() + seconds * 1000;
    setRemainingSeconds(seconds);
    setIsRunning(true);
  }

  function pauseTimer() {
    if (endTime.current !== null) setRemainingSeconds(Math.max(0, Math.ceil((endTime.current - Date.now()) / 1000)));
    endTime.current = null;
    setIsRunning(false);
  }

  function resetTimer() {
    endTime.current = null;
    setIsRunning(false);
    setRemainingSeconds(0);
    setMessage('');
  }

  function changeStep(nextIndex: number) {
    if (!recipe || nextIndex < 0 || nextIndex >= recipe.steps.length) return;
    resetTimer();
    setStepIndex(nextIndex);
    setTimerMinutes('5');
  }

  const stepCount = recipe?.steps.length ?? 0;
  const minutes = Math.floor(remainingSeconds / 60).toString().padStart(2, '0');
  const seconds = (remainingSeconds % 60).toString().padStart(2, '0');

  return (
    <View style={styles.screen}>
      <StatusBar hidden />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Pressable accessibilityRole="button" accessibilityLabel="Sair do modo de preparo" onPress={() => router.back()} style={styles.backButton}>
            <AppIcon name="arrow-left" size={20} color="#FCFAF5" />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={styles.eyebrow}>MODO DE PREPARO</Text>
            <Text numberOfLines={1} style={styles.recipeTitle}>{recipe?.title ?? (message || 'Carregando receita...')}</Text>
          </View>
        </View>
        {recipe ? (
          <View style={styles.content}>
            <Text style={styles.progressLabel}>ETAPA {stepIndex + 1} DE {stepCount}</Text>
            <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${((stepIndex + 1) / stepCount) * 100}%` }]} /></View>
            <View style={styles.stepCard}>
              <Text style={styles.stepNumber}>{String(stepIndex + 1).padStart(2, '0')}</Text>
              <Text accessibilityRole="text" style={styles.stepText}>{recipe.steps[stepIndex]}</Text>
            </View>
            <View style={styles.timerCard}>
              <Text style={styles.timerLabel}>TEMPORIZADOR DESTA ETAPA</Text>
              {isRunning || remainingSeconds > 0 ? (
                <Text accessibilityLiveRegion="polite" style={styles.timerDisplay}>{minutes}:{seconds}</Text>
              ) : (
                <View style={styles.timerInputRow}>
                  <TextInput
                    accessibilityLabel="Duração do temporizador em minutos"
                    keyboardType="number-pad"
                    value={timerMinutes}
                    onChangeText={(value) => setTimerMinutes(value.replace(/[^0-9]/g, ''))}
                    style={styles.timerInput}
                    maxLength={3}
                  />
                  <Text style={styles.timerUnit}>minutos</Text>
                </View>
              )}
              <View style={styles.timerActions}>
                <Pressable accessibilityRole="button" onPress={() => void (isRunning ? pauseTimer() : startTimer())} style={styles.timerPrimary}>
                  <Text style={styles.timerPrimaryText}>{isRunning ? 'Pausar' : remainingSeconds > 0 ? 'Retomar' : 'Iniciar temporizador'}</Text>
                </Pressable>
                {remainingSeconds > 0 ? <Pressable accessibilityRole="button" onPress={() => void resetTimer()} style={styles.timerSecondary}><Text style={styles.timerSecondaryText}>Zerar</Text></Pressable> : null}
              </View>
              <Text style={styles.timerHint}>O temporizador avisa nesta tela; mantenha o app aberto durante o preparo.</Text>
            </View>
            {message ? <Text accessibilityRole="alert" style={styles.message}>{message}</Text> : null}
            <View style={styles.navigation}>
              <Pressable accessibilityRole="button" disabled={stepIndex === 0} onPress={() => void changeStep(stepIndex - 1)} style={[styles.navButton, stepIndex === 0 && styles.disabledButton]}>
                <Text style={styles.navText}>Anterior</Text>
              </Pressable>
              {stepIndex < stepCount - 1 ? (
                <Pressable accessibilityRole="button" onPress={() => void changeStep(stepIndex + 1)} style={[styles.navButton, styles.nextButton]}>
                  <Text style={styles.navText}>Próxima etapa</Text>
                </Pressable>
              ) : (
                <Pressable accessibilityRole="button" onPress={() => router.back()} style={[styles.navButton, styles.nextButton]}>
                  <Text style={styles.navText}>Finalizar preparo</Text>
                </Pressable>
              )}
            </View>
          </View>
        ) : <Text accessibilityRole={message ? 'alert' : 'text'} style={styles.message}>{message || 'Carregando receita...'}</Text>}
      </SafeAreaView>
    </View>
  );
}
