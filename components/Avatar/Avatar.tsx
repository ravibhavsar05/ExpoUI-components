import React, { useMemo } from 'react';
import { Image, Text, View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import type { AvatarProps } from './Avatar.types';
import { avatarSizes, createAvatarStyles } from './styles';

export function Avatar({ source, size = 'md', fallback }: AvatarProps) {
  const { colors } = useTheme();
  const avatarStyles = useMemo(() => createAvatarStyles(colors), [colors]);

  const dimension = avatarSizes[size];
  const fallbackStyle =
    avatarStyles[`fallback${size.charAt(0).toUpperCase()}${size.slice(1)}` as keyof typeof avatarStyles];

  return (
    <View style={[avatarStyles.container, avatarStyles[size]]}>
      {source ? (
        <Image
          source={source}
          style={{ width: dimension, height: dimension, borderRadius: dimension / 2 }}
          resizeMode="cover"
        />
      ) : (
        <Text style={[avatarStyles.fallback, fallbackStyle]}>
          {fallback ? fallback.charAt(0).toUpperCase() : '?'}
        </Text>
      )}
    </View>
  );
}
