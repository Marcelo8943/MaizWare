import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppInput } from '@/components/ui/AppInput';
import { BackButton } from '@/components/ui/BackButton';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { palette } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services/authService';

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
};

type FocusedInput = 'firstName' | 'lastName' | 'email' | 'password' | 'confirm' | null;

export default function SignupScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { setCurrentUser } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [focusedInput, setFocusedInput] = useState<FocusedInput>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    ...MaterialCommunityIcons.font,
  });

  if (!fontsLoaded) {
    return null;
  }

  const contentWidth = Math.min(width, 390);

  const handleSignup = async () => {
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim()) {
      setErrorMessage('Completa nombre, apellido, correo y contrasena.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('La contrasena debe tener al menos 6 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Las contrasenas no coinciden.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage('');

      const response = await authService.register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password,
      });

      setCurrentUser(response.user);
      router.replace('/home');
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'No se pudo crear la cuenta.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearError = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setErrorMessage('');
  };

  return (
    <LinearGradient
      colors={['#DFF9FC', palette.background, '#B9E9F1']}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.screen, { maxWidth: contentWidth }]}>
          <View style={styles.header}>
            <BackButton replaceTo="/login" style={styles.backButton} />
            <Text style={styles.headerTitle}>Crear cuenta</Text>
            <View style={styles.headerSpacer} />
          </View>

          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.logoBox}>
              <MaterialCommunityIcons
                name="account-plus-outline"
                color={palette.background}
                size={38}
              />
            </View>

            <View style={styles.titleGroup}>
              <Text style={styles.title}>Bienvenida a MaizWare</Text>
              <Text style={styles.subtitle}>
                Crea tu perfil para guardar tu progreso emocional desde cero.
              </Text>
            </View>

            <View style={styles.form}>
              <AppInput
                iconName="account-outline"
                isFocused={focusedInput === 'firstName'}
                placeholder="Nombre"
                autoCapitalize="words"
                onBlur={() => setFocusedInput(null)}
                onChangeText={clearError(setFirstName)}
                onFocus={() => setFocusedInput('firstName')}
                value={firstName}
              />

              <AppInput
                iconName="account-outline"
                isFocused={focusedInput === 'lastName'}
                placeholder="Apellido"
                autoCapitalize="words"
                onBlur={() => setFocusedInput(null)}
                onChangeText={clearError(setLastName)}
                onFocus={() => setFocusedInput('lastName')}
                value={lastName}
              />

              <AppInput
                iconName="email-outline"
                isFocused={focusedInput === 'email'}
                placeholder="Correo electronico"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                onBlur={() => setFocusedInput(null)}
                onChangeText={clearError(setEmail)}
                onFocus={() => setFocusedInput('email')}
                value={email}
              />

              <AppInput
                iconName="lock-outline"
                isFocused={focusedInput === 'password'}
                placeholder="Contrasena"
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                onBlur={() => setFocusedInput(null)}
                onChangeText={clearError(setPassword)}
                onFocus={() => setFocusedInput('password')}
                value={password}
              />

              <AppInput
                iconName="lock-check-outline"
                isFocused={focusedInput === 'confirm'}
                placeholder="Confirmar contrasena"
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                onBlur={() => setFocusedInput(null)}
                onChangeText={clearError(setConfirmPassword)}
                onFocus={() => setFocusedInput('confirm')}
                value={confirmPassword}
              />

              {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

              <PrimaryButton
                title={isSubmitting ? 'Creando cuenta...' : 'Registrarme'}
                accessibilityRole="button"
                iconName="arrow-right"
                onPress={handleSignup}
                style={styles.ctaButton}
                contentStyle={styles.ctaGradient}
                textStyle={styles.ctaText}
              />

              {isSubmitting ? <ActivityIndicator color={palette.title} /> : null}

              <Pressable
                accessibilityRole="button"
                onPress={() => router.replace('/login')}
              >
                <Text style={styles.loginLine}>
                  Ya tienes cuenta? <Text style={styles.loginLink}>Iniciar sesion</Text>
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
  },
  screen: {
    width: '100%',
    flex: 1,
  },
  header: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  backButton: {
    backgroundColor: palette.white,
  },
  headerTitle: {
    color: palette.title,
    fontFamily: fontFamily.extraBold,
    fontSize: 18,
    lineHeight: 24,
  },
  headerSpacer: {
    width: 42,
    height: 42,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 36,
  },
  logoBox: {
    width: 82,
    height: 82,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    backgroundColor: palette.navy,
    marginBottom: 26,
  },
  titleGroup: {
    alignItems: 'center',
    marginBottom: 28,
  },
  title: {
    color: palette.title,
    fontFamily: fontFamily.extraBold,
    fontSize: 28,
    lineHeight: 35,
    textAlign: 'center',
  },
  subtitle: {
    maxWidth: 310,
    color: palette.navy,
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 10,
  },
  form: {
    width: '100%',
    alignItems: 'center',
    gap: 14,
  },
  errorText: {
    width: '100%',
    maxWidth: 315,
    color: palette.navy,
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
  },
  ctaButton: {
    borderRadius: 18,
    marginTop: 4,
  },
  ctaGradient: {
    height: 56,
    borderRadius: 18,
  },
  ctaText: {
    fontFamily: fontFamily.extraBold,
    fontSize: 17,
    lineHeight: 23,
  },
  loginLine: {
    color: palette.mutedText,
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
    textAlign: 'center',
  },
  loginLink: {
    color: palette.navy,
    fontFamily: fontFamily.bold,
  },
});
