import { StyleSheet } from 'react-native';
import type { ColorPalette } from '@/theme/colors';
import { scale, scaleFont, spacing } from '../../theme';

export function createButtonStyles(colors: ColorPalette) {
  return StyleSheet.create({
    base: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: scale(8),
      alignItems: 'center',
      justifyContent: 'center',
    },
    primary: {
      backgroundColor: colors.primary,
    },
    secondary: {
      backgroundColor: colors.secondary,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: colors.primary,
    },
    gradient: {
      backgroundColor: 'transparent',
      overflow: 'hidden',
    },
    sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
    md: {},
    lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl },
    disabled: {
      opacity: 0.5,
    },
    text: {
      fontSize: scaleFont(16),
      fontWeight: '600',
    },
    textOutline: {
      color: colors.text,
    },
    textFilled: {
      color: '#fff',
    },
  });
}
