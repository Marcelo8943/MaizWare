import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

export type EmotionOption = {
  id?: number;
  emoji: string;
  label: string;
};

type EmotionSelectorProps = {
  emotions?: EmotionOption[];
  selectedEmotion?: string;
  onSelectEmotion?: (emotion: EmotionOption) => void;
};

const defaultEmotions: EmotionOption[] = [
  { emoji: '🙂', label: 'Feliz' },
  { emoji: '😰', label: 'Ansioso' },
  { emoji: '😌', label: 'Calmado' },
  { emoji: '😔', label: 'Triste' },
];

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
};

export function EmotionSelector({
  emotions = defaultEmotions,
  selectedEmotion = 'Feliz',
  onSelectEmotion,
}: EmotionSelectorProps) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]}>
      <Text style={[styles.title, { color: theme.text }]}>Como te sientes hoy?</Text>
      <Text style={[styles.subtitle, { color: theme.mutedText }]}>
        Toca para registrar tu estado de animo
      </Text>

      <View style={styles.emotionGrid}>
        {emotions.map((emotion) => {
          const isSelected = selectedEmotion === emotion.label;

          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              key={`${emotion.id ?? emotion.label}-${emotion.label}`}
              onPress={() => onSelectEmotion?.(emotion)}
              style={({ pressed }) => [
                styles.emotionButton,
                { backgroundColor: theme.softSurface },
                isSelected && styles.emotionButtonSelected,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.emoji}>{emotion.emoji}</Text>
              <Text style={[styles.emotionLabel, { color: theme.text }]}>
                {emotion.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 24,
    padding: 22,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  subtitle: {
    marginTop: 7,
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  emotionGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  emotionButton: {
    flex: 1,
    minHeight: 86,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 150, 199, 0.22)',
    borderRadius: 24,
  },
  emotionButtonSelected: {
    borderColor: palette.ctaEnd,
  },
  pressed: {
    opacity: 0.72,
  },
  emoji: {
    fontSize: 20,
    lineHeight: 26,
  },
  emotionLabel: {
    marginTop: 6,
    fontFamily: fontFamily.medium,
    fontSize: 11,
    lineHeight: 15,
  },
});
