import { StyleSheet } from 'react-native';
import type { ColorPalette } from '@/theme/colors';
import { scale, scaleFont, spacing } from '../../theme';

export function createBadgeStyles(colors: ColorPalette) {
  return StyleSheet.create({
    base: {
      alignSelf: 'flex-start',
      paddingHorizontal: spacing.sm,
      borderRadius: scale(999),
    },
    default: { backgroundColor: colors.primary },
    success: { backgroundColor: colors.success },
    warning: { backgroundColor: colors.warning },
    error: { backgroundColor: colors.error },
    sm: { paddingVertical: 2 },
    md: { paddingVertical: spacing.xs },
    text: {
      color: '#fff',
      fontWeight: '600',
    },
    textSm: { fontSize: scaleFont(12) },
    textMd: { fontSize: scaleFont(14) },
  });
}
