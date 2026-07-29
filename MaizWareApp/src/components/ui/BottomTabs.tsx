import { MaterialCommunityIcons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

const tabs = [
  { label: 'Inicio', iconName: 'home-variant-outline', href: '/home' },
  { label: 'Progreso', iconName: 'chart-box-outline', href: '/ProgressScreen' },
  { label: 'Ayuda', iconName: 'map-marker-outline', href: '/help-centers' },
  { label: 'Ejercicios', iconName: 'meditation', href: '/RelaxationExercises' },
  { label: 'Perfil', iconName: 'account', href: '/Profile' },
] as const;

const fontFamily = {
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
};

export function BottomTabs() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme } = useAppTheme();

  return (
    <View style={[styles.bottomNav, { backgroundColor: theme.tabSurface }]}>
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;

        return (
          <Pressable
            key={tab.label}
            accessibilityRole="button"
            onPress={() => router.push(tab.href)}
            style={styles.tabButton}
          >
            <MaterialCommunityIcons
              name={tab.iconName}
              color={isActive ? palette.title : theme.mutedText}
              size={23}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: theme.mutedText },
                isActive && styles.tabLabelActive,
              ]}
            >
              {tab.label}
            </Text>
            {isActive ? <View style={styles.activeDot} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: palette.white,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 12,
    shadowColor: palette.navy,
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 12,
  },
  tabButton: {
    minWidth: 56,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabLabel: {
    color: palette.inputText,
    fontFamily: fontFamily.medium,
    fontSize: 10,
    lineHeight: 14,
  },
  tabLabelActive: {
    color: palette.title,
    fontFamily: fontFamily.bold,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: palette.title,
  },
});
