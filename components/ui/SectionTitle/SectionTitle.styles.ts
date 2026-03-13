import { StyleSheet } from 'react-native';
import { scaleFont } from '@/theme/fontScale';
import { scale } from '@/theme/responsive';

export function createSectionTitleStyles() {
  return StyleSheet.create({
    sectionHeader: {
      marginBottom: scale(12),
    },
    sectionTitle: {
      fontSize: scaleFont(18),
      fontWeight: '700',
    },
    sectionSubtitle: {
      fontSize: scaleFont(12),
      marginTop: scale(4),
    },
  });
}
