import { FontAwesome, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppInput } from '@/components/ui/AppInput';
import { BackButton } from '@/components/ui/BackButton';
import { BottomTabs } from '@/components/ui/BottomTabs';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { palette } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { AppTheme, useAppTheme } from '@/context/ThemeContext';
import { UserDto, usersService } from '@/services/usersService';

type SettingsItemProps = {
  iconName: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  title: string;
  isDarkMode: boolean;
  theme: AppTheme;
};

const fontFamily = {
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
};

function SettingsItem({ iconName, title, theme }: SettingsItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={[styles.settingsItem, { backgroundColor: theme.surface }]}
    >
      <View style={[styles.settingsIconShell, { backgroundColor: theme.softSurface }]}>
        <MaterialCommunityIcons name={iconName} color={theme.text} size={19} />
      </View>
      <Text style={[styles.settingsTitle, { color: theme.text }]}>{title}</Text>
      <Ionicons name="chevron-forward" color={palette.title} size={18} />
    </Pressable>
  );
}

export default function Profile() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { currentUser, currentUserId, logout } = useAuth();
  const activeUserId = currentUserId ?? 1;
  const [focusedInput, setFocusedInput] = useState<'email' | 'password' | null>(null);
  const { theme, isDarkMode, setThemeName, toggleTheme } = useAppTheme();
  const [user, setUser] = useState<UserDto | null>(currentUser);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [profileError, setProfileError] = useState('');

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    ...FontAwesome.font,
    ...Ionicons.font,
    ...MaterialCommunityIcons.font,
  });

  const contentWidth = Math.min(width, 390);
  const iconColor = isDarkMode ? palette.background : palette.border;

  const setLightMode = () => setThemeName('light');
  const setDarkMode = () => setThemeName('dark');
  const fullName = user?.profile
    ? `${user.profile.firstName} ${user.profile.lastName}`
    : 'Sofia Garcia';

  useEffect(() => {
    let isMounted = true;

    async function loadUser() {
      try {
        setIsLoadingUser(true);
        setProfileError('');
        const response = await usersService.getUser(activeUserId);

        if (isMounted) {
          setUser(response);
        }
      } catch (error) {
        if (isMounted) {
          setProfileError(
            error instanceof Error ? error.message : 'No se pudo cargar el perfil.',
          );
        }
      } finally {
        if (isMounted) {
          setIsLoadingUser(false);
        }
      }
    }

    loadUser();

    return () => {
      isMounted = false;
    };
  }, [activeUserId]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <View style={[styles.screen, { maxWidth: contentWidth, backgroundColor: theme.background }]}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <BackButton style={[styles.backButton, { backgroundColor: theme.softSurface }]} />
            <Text style={styles.headerTitle}>Perfil</Text>
          </View>

          <View style={styles.profileHeader}>
            <View style={[styles.avatarShell, { backgroundColor: theme.surface }]}>
              <FontAwesome name="user-o" color={theme.text} size={45} />
              <View style={styles.cameraButton}>
                <Ionicons name="camera-outline" color={palette.white} size={16} />
              </View>
            </View>
            <Text style={[styles.profileName, { color: theme.text }]}>{fullName}</Text>
            <View style={styles.planBadge}>
            </View>
          </View>

          {isLoadingUser ? (
            <View style={[styles.statusCard, { backgroundColor: theme.surface }]}>
              <ActivityIndicator color={palette.title} />
              <Text style={[styles.statusText, { color: theme.mutedText }]}>
                Cargando perfil desde MaizWareAPI...
              </Text>
            </View>
          ) : null}

          {profileError ? (
            <View style={[styles.statusCard, { backgroundColor: theme.surface }]}>
              <Text style={[styles.statusText, { color: theme.mutedText }]}>
                {profileError}
              </Text>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>INFORMACION PERSONAL</Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>CORREO ELECTRONICO</Text>
              <AppInput
                iconName="email-outline"
                value={user?.email ?? 'sofia.garcia@email.com'}
                editable={false}
                isFocused={focusedInput === 'email'}
                iconColor={iconColor}
                inputShellStyle={{
                  backgroundColor: theme.inputBackground,
                  borderColor: focusedInput === 'email' ? palette.title : palette.border,
                }}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
                style={[styles.inputText, { color: theme.text }]}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>CONTRASENA</Text>
              <AppInput
                iconName="lock-outline"
                value="**********"
                editable={false}
                secureTextEntry
                isFocused={focusedInput === 'password'}
                iconColor={iconColor}
                inputShellStyle={{
                  backgroundColor: theme.inputBackground,
                  borderColor: focusedInput === 'password' ? palette.title : palette.border,
                }}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                style={[styles.inputText, { color: theme.text }]}
              />
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>AJUSTES DE CUENTA</Text>
            <View style={styles.settingsList}>
              <SettingsItem
                iconName="shield-check-outline"
                title="Privacidad y seguridad"
                isDarkMode={isDarkMode}
                theme={theme}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>APARIENCIA</Text>
            <View style={[styles.themeCard, { backgroundColor: theme.surface }]}>
              <Pressable
                accessibilityRole="button"
                onPress={setLightMode}
                style={[
                  styles.themeOption,
                  !isDarkMode && styles.themeOptionActive,
                ]}
              >
                <MaterialCommunityIcons
                  name="white-balance-sunny"
                  color={!isDarkMode ? palette.white : palette.title}
                  size={18}
                />
                <Text
                  style={[
                    styles.themeOptionText,
                    { color: !isDarkMode ? palette.white : theme.text },
                  ]}
                >
                  Modo claro
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={setDarkMode}
                style={[
                  styles.themeOption,
                  isDarkMode && styles.themeOptionActive,
                ]}
              >
                <MaterialCommunityIcons
                  name="moon-waning-crescent"
                  color={isDarkMode ? palette.white : palette.title}
                  size={18}
                />
                <Text
                  style={[
                    styles.themeOptionText,
                    { color: isDarkMode ? palette.white : theme.text },
                  ]}
                >
                  Modo oscuro
                </Text>
              </Pressable>

              <View style={styles.switchRow}>
                <Text style={[styles.switchText, { color: theme.text }]}>
                  Oscuro activo
                </Text>
                <Switch
                  value={isDarkMode}
                  onValueChange={toggleTheme}
                  trackColor={{ false: palette.background, true: palette.title }}
                  thumbColor={palette.white}
                />
              </View>
            </View>
          </View>

          <PrimaryButton
            title="Cerrar sesion"
            accessibilityRole="button"
            iconName="logout-variant"
            onPress={() => {
              logout();
              router.replace('/login');
            }}
            style={styles.logoutButton}
            contentStyle={styles.logoutGradient}
            textStyle={styles.logoutText}
          />
        </ScrollView>

        <BottomTabs />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: palette.white,
  },
  screen: {
    width: '100%',
    flex: 1,
    backgroundColor: palette.white,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 108,
    gap: 18,
  },
  header: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    backgroundColor: 'rgba(202, 240, 248, 0.45)',
    shadowOpacity: 0.06,
    elevation: 3,
  },
  headerTitle: {
    color: palette.title,
    fontFamily: fontFamily.extraBold,
    fontSize: 22,
    lineHeight: 28,
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 4,
    paddingBottom: 18,
  },
  avatarShell: {
    width: 104,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: palette.border,
    borderRadius: 52,
    backgroundColor: palette.white,
    shadowColor: palette.title,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 4,
  },
  cameraButton: {
    position: 'absolute',
    right: 2,
    bottom: 8,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: palette.white,
    borderRadius: 15,
    backgroundColor: palette.title,
  },
  profileName: {
    marginTop: 14,
    color: palette.navy,
    fontFamily: fontFamily.extraBold,
    fontSize: 19,
    lineHeight: 24,
  },
  planBadge: {
    minHeight: 28,
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: palette.background,
    marginTop: 8,
    paddingHorizontal: 20,
  },
  planText: {
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 11,
    lineHeight: 15,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.4,
  },
  fieldGroup: {
    alignItems: 'center',
    gap: 8,
  },
  fieldLabel: {
    width: '100%',
    maxWidth: 315,
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.3,
  },
  inputText: {
    fontSize: 13,
    fontFamily: fontFamily.medium,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0, 180, 216, 0.2)',
  },
  statusCard: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 24,
    paddingHorizontal: 16,
  },
  statusText: {
    flex: 1,
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  settingsList: {
    gap: 12,
  },
  settingsItem: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 180, 216, 0.28)',
    borderRadius: 16,
    backgroundColor: palette.white,
    paddingHorizontal: 14,
    shadowColor: palette.navy,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  settingsIconShell: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: 'rgba(202, 240, 248, 0.58)',
    marginRight: 12,
  },
  settingsTitle: {
    flex: 1,
    color: palette.navy,
    fontFamily: fontFamily.bold,
    fontSize: 13,
    lineHeight: 18,
  },
  logoutButton: {
    minHeight: 56,
    borderRadius: 18,
  },
  logoutGradient: {
    minHeight: 56,
    borderRadius: 18,
    gap: 10,
  },
  logoutText: {
    fontSize: 14,
    lineHeight: 18,
  },
  themeCard: {
    borderWidth: 1,
    borderColor: 'rgba(0, 180, 216, 0.28)',
    borderRadius: 16,
    padding: 12,
    gap: 10,
    shadowColor: palette.navy,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  themeOption: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  themeOptionActive: {
    backgroundColor: palette.title,
  },
  themeOptionText: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    lineHeight: 18,
  },
  switchRow: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 180, 216, 0.18)',
    paddingTop: 8,
  },
  switchText: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
    lineHeight: 18,
  },
});
