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
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AppInput } from '@/components/ui/AppInput';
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

export default function LoginScreen() {
  const router = useRouter();
  const { setCurrentUser } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedInput, setFocusedInput] = useState<'email' | 'password' | null>(null);
  const [buttonScale] = useState(() => new Animated.Value(1));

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

  const animateButton = (toValue: number) => {
    Animated.timing(buttonScale, {
      toValue,
      duration: 110,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setLoginError('Ingresa correo y contrasena.');
      return;
    }

    try {
      setIsSubmitting(true);
      setLoginError('');
      const response = await authService.login({
        email: email.trim(),
        password,
      });

      setCurrentUser(response.user);
      router.replace('/home');
    } catch (error) {
      setLoginError(
        error instanceof Error ? error.message : 'No se pudo conectar con la API.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setLoginError('');
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setLoginError('');
  };

  return (
    <LinearGradient
      colors={['#DFF9FC', palette.background, '#B9E9F1']}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.screen}
    >
      <View style={styles.loginCard}>
        <View style={styles.logoSection}>
          <View style={styles.logoBox}>
            <MaterialCommunityIcons
              name="account-outline"
              color={palette.background}
              size={42}
            />
          </View>
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Iniciar Sesion</Text>
        </View>

        <View style={styles.form}>
          <AppInput
            iconName="email-outline"
            isFocused={focusedInput === 'email'}
            placeholder="Correo electronico"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            onBlur={() => setFocusedInput(null)}
            onChangeText={handleEmailChange}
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
            onChangeText={handlePasswordChange}
            onFocus={() => setFocusedInput('password')}
            value={password}
          />

          <Pressable accessibilityRole="button" style={styles.forgotButton}>
            <Text style={styles.forgotText}>Olvidaste tu contrasena?</Text>
          </Pressable>

          {loginError ? <Text style={styles.errorText}>{loginError}</Text> : null}

          <Animated.View
            style={[
              styles.buttonShadow,
              {
                transform: [{ scale: buttonScale }],
              },
            ]}
          >
            <PrimaryButton
              title={isSubmitting ? 'Conectando...' : 'Iniciar Sesion'}
              accessibilityRole="button"
              onPress={handleLogin}
              onPressIn={() => animateButton(0.97)}
              onPressOut={() => animateButton(1)}
              style={styles.ctaButton}
              contentStyle={styles.ctaGradient}
              textStyle={styles.ctaText}
            />
          </Animated.View>

          {isSubmitting ? <ActivityIndicator color={palette.title} /> : null}

          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/signup')}
          >
            <Text style={styles.signupLine}>
              No tienes cuenta? <Text style={styles.signupLink}>Sign-up</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  loginCard: {
    width: '100%',
    maxWidth: 315,
    alignItems: 'center',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 46,
  },
  logoBox: {
    width: 86,
    height: 86,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 28,
    backgroundColor: palette.navy,
  },
  header: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 34,
  },
  title: {
    color: palette.title,
    fontFamily: fontFamily.extraBold,
    fontSize: 34,
    lineHeight: 42,
    textAlign: 'center',
  },
  form: {
    width: '100%',
    alignItems: 'center',
    gap: 14,
  },
  forgotButton: {
    width: '100%',
    maxWidth: 315,
    alignItems: 'flex-end',
    marginTop: -2,
    marginBottom: 4,
  },
  forgotText: {
    color: palette.border,
    fontFamily: fontFamily.medium,
    fontSize: 15,
    lineHeight: 21,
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
  buttonShadow: {
    width: '100%',
    maxWidth: 315,
    borderRadius: 18,
  },
  ctaButton: {
    borderRadius: 18,
  },
  ctaGradient: {
    height: 56,
    borderRadius: 18,
  },
  ctaText: {
    fontFamily: fontFamily.extraBold,
    fontSize: 18,
    lineHeight: 24,
  },
  signupLine: {
    marginTop: 8,
    textAlign: 'center',
    color: palette.mutedText,
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  signupLink: {
    color: palette.navy,
    fontFamily: fontFamily.bold,
  },
});
