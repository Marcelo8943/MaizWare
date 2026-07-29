import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  StyleProp,
  TextStyle,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';

import { palette } from '@/constants/Colors';

type AppInputProps = Omit<TextInputProps, 'style'> & {
  iconName: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  isFocused?: boolean;
  style?: StyleProp<TextStyle>;
  inputShellStyle?: StyleProp<ViewStyle>;
  iconColor?: string;
};

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
};

export function AppInput({
  iconName,
  isFocused = false,
  secureTextEntry,
  style,
  inputShellStyle,
  iconColor = palette.border,
  ...textInputProps
}: AppInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const shouldShowPasswordToggle = Boolean(secureTextEntry);

  return (
    <View style={[styles.inputShell, isFocused && styles.inputShellFocused, inputShellStyle]}>
      <MaterialCommunityIcons
        name={iconName}
        color={iconColor}
        size={iconName === 'lock-outline' ? 25 : 24}
        style={styles.inputIcon}
      />
      <TextInput
        {...textInputProps}
        style={[styles.input, styles.noFocusOutline, style]}
        placeholderTextColor={palette.inputText}
        selectionColor={palette.title}
        cursorColor={palette.title}
        secureTextEntry={secureTextEntry && !isPasswordVisible}
      />
      {shouldShowPasswordToggle ? (
        <Pressable
          accessibilityLabel={
            isPasswordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'
          }
          hitSlop={10}
          onPress={() => setIsPasswordVisible((current) => !current)}
          style={styles.eyeButton}
        >
          <MaterialCommunityIcons
            name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
            color={iconColor}
            size={22}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  inputShell: {
    width: '100%',
    maxWidth: 315,
    height: 54,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: palette.border,
    borderRadius: 18,
    backgroundColor: palette.white,
  },
  inputShellFocused: {
    borderColor: palette.title,
  },
  inputIcon: {
    width: 30,
  },
  input: {
    flex: 1,
    minWidth: 0,
    marginLeft: 4,
    paddingVertical: 0,
    backgroundColor: 'transparent',
    color: palette.navy,
    fontFamily: fontFamily.regular,
    fontSize: 17,
  },
  noFocusOutline: {
    outlineColor: 'transparent',
    outlineStyle: 'solid',
    outlineWidth: 0,
  },
  eyeButton: {
    width: 30,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
