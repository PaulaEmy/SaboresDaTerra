import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/app-icon';
import { useAppState } from '@/components/app-state';
import { homeStyles } from '@/styles/home.styles';

export default function HomeScreen() {
  const { signOut } = useAppState();
  const [error, setError] = useState('');

  async function continueAsVisitor() {
    try {
      await signOut();
      router.replace('/app-home');
    } catch (signOutError) {
      setError(signOutError instanceof Error ? signOutError.message : 'Não foi possível iniciar como visitante.');
    }
  }

  return (
    <View style={homeStyles.container}>
      <SafeAreaView style={homeStyles.safeArea}>
        <View style={homeStyles.content}>
          <View style={homeStyles.mark}><AppIcon name="chef-hat" size={35} color="#FCFAF5" /></View>
          <Text style={homeStyles.eyebrow}>CULINÁRIA COM RAÍZES</Text>
          <Text style={homeStyles.title}>Sabores da Terra</Text>
          <Text style={homeStyles.description}>
            Receitas de estação, ingredientes de verdade e histórias que passam de cozinha em cozinha.
          </Text>
          <View style={homeStyles.divider} />
        </View>

        <View style={homeStyles.actions}>
          <Pressable style={homeStyles.primaryButton} onPress={() => router.push('/login')}>
            <Text style={homeStyles.primaryButtonLabel}>ENTRAR</Text>
          </Pressable>
          <Pressable style={homeStyles.secondaryButton} onPress={() => router.push('/signup')}>
            <Text style={homeStyles.secondaryButtonLabel}>CRIAR MINHA CONTA</Text>
          </Pressable>
          <Pressable onPress={() => void continueAsVisitor()}>
            <Text style={homeStyles.accountLink}>Explorar como visitante</Text>
          </Pressable>
          {error ? <Text accessibilityRole="alert" style={homeStyles.error}>{error}</Text> : null}
        </View>
      </SafeAreaView>
    </View>
  );
}
