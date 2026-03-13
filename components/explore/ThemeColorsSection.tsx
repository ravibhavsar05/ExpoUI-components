import { SectionTitle } from '@/components/ui/SectionTitle';
import { ThemeColorSwatches } from '@/components/ui/ThemeColorSwatches';
import { scale } from '@/theme/responsive';
import { StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  section: { marginBottom: scale(32) },
});

export function ThemeColorsSection() {
  return (
    <>
      <SectionTitle
        title="Theme colors"
        subtitle="Palette for light/dark mode."
      />
      <View style={styles.section}>
        <ThemeColorSwatches />
      </View>
    </>
  );
}
