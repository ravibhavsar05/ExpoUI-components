import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import type { ColorPalette } from '@/theme/colors';
import { scale } from '@/theme/responsive';

const COLOR_KEYS: (keyof ColorPalette)[] = [
  'primary',
  'secondary',
  'success',
  'warning',
  'error',
];

function createStyles() {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: scale(12),
      marginBottom: scale(8),
    },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    dot: {
      width: scale(20),
      height: scale(20),
      borderRadius: scale(10),
    },
    label: {
      fontSize: scale(12),
      marginRight: scale(8),
    },
  });
}

export function ThemeColorSwatches() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.row}>
      {COLOR_KEYS.map((key) => (
        <View key={key} style={styles.item}>
          <View style={[styles.dot, { backgroundColor: colors[key] as string }]} />
          <Text style={[styles.label, { color: colors.textSecondary }]}>{key}</Text>
        </View>
      ))}
    </View>
  );
}
