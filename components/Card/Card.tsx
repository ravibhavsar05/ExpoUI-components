import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import type { CardProps } from './Card.types';
import { createCardStyles } from './styles';

export function Card({
  children,
  padding = 'md',
  elevated = true,
}: CardProps) {
  const { colors } = useTheme();
  const cardStyles = useMemo(() => createCardStyles(colors), [colors]);

  return (
    <View
      style={[
        cardStyles.base,
        padding === 'none' ? cardStyles.paddingNone : padding === 'sm' ? cardStyles.paddingSm : padding === 'lg' ? cardStyles.paddingLg : cardStyles.paddingMd,
        elevated && cardStyles.elevated,
      ]}
    >
      {children}
    </View>
  );
}
