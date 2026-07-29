import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

import { palette } from '@/constants/Colors';

type ChatInputBarProps = TextInputProps & {
  value: string;
  onSend: () => void;
};

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
};

export function ChatInputBar({ value, onSend, ...textInputProps }: ChatInputBarProps) {
  const canSend = value.trim().length > 0;

  return (
    <View style={styles.inputBar}>
      <View style={styles.inputShell}>
        <MaterialCommunityIcons name="emoticon-outline" color={palette.border} size={22} />
        <TextInput
          {...textInputProps}
          value={value}
          placeholder="Escribe cómo te sientes..."
          placeholderTextColor={palette.inputText}
          style={styles.input}
        />
        <MaterialCommunityIcons name="microphone-off" color={palette.border} size={22} />
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Enviar mensaje"
        disabled={!canSend}
        onPress={onSend}
        style={({ pressed }) => [
          styles.sendButton,
          pressed && styles.pressed,
          !canSend && styles.disabled,
        ]}
      >
        <LinearGradient
          colors={[palette.title, palette.ctaEnd]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.sendGradient}
        >
          <Ionicons name="arrow-up" color={palette.white} size={22} />
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  inputBar: {
    minHeight: 78,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(3, 4, 94, 0.08)',
    backgroundColor: palette.white,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
  },
  inputShell: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 2,
    borderColor: palette.border,
    borderRadius: 24,
    backgroundColor: palette.white,
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 0,
    color: palette.navy,
    fontFamily: fontFamily.regular,
    fontSize: 14,
  },
  sendButton: {
    width: 48,
    height: 48,
    overflow: 'hidden',
    borderRadius: 24,
    shadowColor: palette.title,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 6,
  },
  sendGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.45,
  },
});
