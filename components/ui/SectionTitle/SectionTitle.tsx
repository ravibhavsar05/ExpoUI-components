import { useMemo } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { createSectionTitleStyles } from './SectionTitle.styles';
import type { SectionTitleProps } from './SectionTitle.types';

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createSectionTitleStyles(), []);

  return (
    <View style={styles.sectionHeader}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      {subtitle ? (
        <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
      ) : null}
    </View>
  );
}
