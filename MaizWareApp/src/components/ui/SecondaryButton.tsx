import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

type SecondaryButtonProps = Omit<PressableProps, 'style'> & {
  title: string;
  iconName?: React.ComponentProps<typeof Ionicons>['name'];
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

const fontFamily = {
  bold: 'PlusJakartaSans_700Bold',
};

export function SecondaryButton({
  title,
  iconName,
  style,
  textStyle,
  ...pressableProps
}: SecondaryButtonProps) {
  const { theme } = useAppTheme();

  return (
    <Pressable
      {...pressableProps}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.softSurface },
        pressed && styles.pressed,
        style,
      ]}
    >
      {iconName ? <Ionicons name={iconName} color={palette.title} size={14} /> : null}
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: 17,
    backgroundColor: palette.background,
    paddingHorizontal: 12,
  },
  pressed: {
    opacity: 0.72,
  },
  text: {
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 11,
    lineHeight: 15,
  },
});
