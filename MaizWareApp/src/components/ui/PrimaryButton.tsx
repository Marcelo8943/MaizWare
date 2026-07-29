import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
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

type PrimaryButtonProps = Omit<PressableProps, 'style'> & {
  title: string;
  iconName?: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

const fontFamily = {
  bold: 'PlusJakartaSans_700Bold',
};

export function PrimaryButton({
  title,
  iconName,
  style,
  contentStyle,
  textStyle,
  ...pressableProps
}: PrimaryButtonProps) {
  return (
    <Pressable
      {...pressableProps}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed, style]}
    >
      <LinearGradient
        colors={[palette.title, palette.ctaEnd]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.gradient, contentStyle]}
      >
        {iconName ? (
          <MaterialCommunityIcons name={iconName} color={palette.white} size={20} />
        ) : null}
        <Text style={[styles.text, textStyle]}>{title}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    minHeight: 48,
    overflow: 'hidden',
    borderRadius: 24,
    shadowColor: palette.title,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 6,
  },
  pressed: {
    opacity: 0.76,
  },
  gradient: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
  },
  text: {
    color: palette.white,
    fontFamily: fontFamily.bold,
    fontSize: 15,
    lineHeight: 20,
  },
});
