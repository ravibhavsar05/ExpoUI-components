import React, { useMemo } from 'react';
import { View, TextInput, Text } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import type { InputProps } from './Input.types';
import { createInputStyles } from './styles';

export function Input({
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  disabled,
  error,
}: InputProps) {
  const { colors } = useTheme();
  const inputStyles = useMemo(() => createInputStyles(colors), [colors]);

  return (
    <View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        secureTextEntry={secureTextEntry}
        editable={!disabled}
        style={[
          inputStyles.input,
          disabled && inputStyles.disabled,
          error && inputStyles.error,
        ]}
      />
      {error ? <Text style={inputStyles.errorText}>{error}</Text> : null}
    </View>
  );
}
