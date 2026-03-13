import { StyleSheet } from 'react-native';
import type { ColorPalette } from '@/theme/colors';
import { scale, scaleFont, spacing } from '../../theme';

export function createInputStyles(colors: ColorPalette) {
  return StyleSheet.create({
    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: scale(8),
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: scaleFont(16),
      color: colors.text,
    },
    disabled: {
      backgroundColor: colors.background,
      opacity: 0.7,
    },
    error: {
      borderColor: colors.error,
    },
    errorText: {
      color: colors.error,
      fontSize: scaleFont(12),
      marginTop: spacing.xs,
    },
  });
}
