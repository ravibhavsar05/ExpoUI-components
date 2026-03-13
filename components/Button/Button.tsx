import React, { useMemo } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';
import type { ButtonProps } from './Button.types';
import { createButtonStyles } from './styles';

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  size = 'md',
}: ButtonProps) {
  const { colors } = useTheme();
  const buttonStyles = useMemo(() => createButtonStyles(colors), [colors]);

  const content = (
    <Text
      style={[
        buttonStyles.text,
        variant === 'outline' ? buttonStyles.textOutline : buttonStyles.textFilled,
      ]}
    >
      {title}
    </Text>
  );

  if (variant === 'gradient') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
        style={disabled && buttonStyles.disabled}
      >
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            buttonStyles.base,
            buttonStyles.gradient,
            buttonStyles[size],
            disabled && buttonStyles.disabled,
          ]}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        buttonStyles.base,
        buttonStyles[variant],
        buttonStyles[size],
        disabled && buttonStyles.disabled,
      ]}
      activeOpacity={0.8}
    >
      {content}
    </TouchableOpacity>
  );
}
