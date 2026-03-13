import { StyleSheet } from 'react-native';
import type { ColorPalette } from '@/theme/colors';
import { scale, scaleFont } from '../../theme';

const sizes = { sm: scale(32), md: scale(48), lg: scale(64) };

export function createAvatarStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      borderRadius: 999,
      backgroundColor: colors.progressTrack,
      alignItems: 'center',
      justifyContent: 'center',
    },
    sm: { width: sizes.sm, height: sizes.sm },
    md: { width: sizes.md, height: sizes.md },
    lg: { width: sizes.lg, height: sizes.lg },
    fallback: {
      color: colors.textSecondary,
      fontWeight: '600',
    },
    fallbackSm: { fontSize: scaleFont(14) },
    fallbackMd: { fontSize: scaleFont(18) },
    fallbackLg: { fontSize: scaleFont(24) },
  });
}

export const avatarSizes = sizes;
