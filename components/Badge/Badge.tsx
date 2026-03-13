import { useTheme } from '@/context/ThemeContext';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import type { BadgeProps } from './Badge.types';
import { createBadgeStyles } from './styles';

export function Badge({
  children,
  variant = 'default',
  size = 'md',
}: BadgeProps) {
  const { colors } = useTheme();
  const badgeStyles = useMemo(() => createBadgeStyles(colors), [colors]);

  return (
    <View style={[badgeStyles.base, badgeStyles[variant], badgeStyles[size]]}>
      <Text style={[badgeStyles.text, size === 'sm' ? badgeStyles.textSm : badgeStyles.textMd]}>
        {children}
      </Text>
    </View>
  );
}
