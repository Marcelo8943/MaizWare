import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

type QuickActionCardProps = {
  title: string;
  subtitle: string;
  iconName: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  onPress?: () => void;
};

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  bold: 'PlusJakartaSans_700Bold',
};

export function QuickActionCard({
  title,
  subtitle,
  iconName,
  onPress,
}: QuickActionCardProps) {
  const { theme } = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.surface },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.iconShell, { backgroundColor: theme.softSurface }]}>
        <MaterialCommunityIcons name={iconName} color={palette.title} size={24} />
      </View>
      <View>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.subtitle, { color: theme.mutedText }]}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 140,
    justifyContent: 'center',
    borderRadius: 24,
    padding: 16,
    gap: 4,
  },
  pressed: {
    opacity: 0.72,
  },
  iconShell: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    marginBottom: 8,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    lineHeight: 20,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    lineHeight: 16,
  },
});
