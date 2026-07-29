import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

type ProgressStatCardProps = {
  iconName: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  label: string;
  value: string;
};

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  bold: 'PlusJakartaSans_700Bold',
};

export function ProgressStatCard({ iconName, label, value }: ProgressStatCardProps) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]}>
      <View style={[styles.iconShell, { backgroundColor: theme.softSurface }]}>
        <MaterialCommunityIcons name={iconName} color={theme.text} size={22} />
      </View>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.label, { color: theme.mutedText }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 104,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    backgroundColor: palette.white,
    padding: 12,
  },
  iconShell: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: palette.background,
    marginBottom: 8,
  },
  value: {
    color: palette.navy,
    fontFamily: fontFamily.bold,
    fontSize: 19,
    lineHeight: 24,
  },
  label: {
    marginTop: 3,
    color: palette.inputText,
    fontFamily: fontFamily.regular,
    fontSize: 10,
    lineHeight: 14,
    textAlign: 'center',
  },
});
