import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import React from 'react';
import {
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

type BackButtonProps = Omit<PressableProps, 'onPress' | 'style'> & {
  color?: string;
  replaceTo?: Href;
  style?: StyleProp<ViewStyle>;
};

export function BackButton({
  color = palette.navy,
  replaceTo,
  style,
  ...pressableProps
}: BackButtonProps) {
  const router = useRouter();
  const { theme } = useAppTheme();

  const handlePress = () => {
    if (replaceTo) {
      router.replace(replaceTo);
      return;
    }

    router.back();
  };

  return (
    <Pressable
      accessibilityRole="button"
      onPress={handlePress}
      {...pressableProps}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.surface },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Ionicons name="arrow-back" color={color === palette.navy ? theme.text : color} size={22} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: palette.white,
    shadowColor: palette.navy,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  pressed: {
    opacity: 0.72,
  },
});
