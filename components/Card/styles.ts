import { StyleSheet } from 'react-native';
import type { ColorPalette } from '@/theme/colors';
import { scale, spacing } from '../../theme';

export function createCardStyles(colors: ColorPalette) {
  return StyleSheet.create({
    base: {
      backgroundColor: colors.surface,
      borderRadius: scale(12),
    },
    paddingNone: { padding: 0 },
    paddingSm: { padding: spacing.sm },
    paddingMd: { padding: spacing.md },
    paddingLg: { padding: spacing.lg },
    elevated: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: scale(8),
      elevation: 4,
    },
  });
}
