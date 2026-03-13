import { Card } from '@/components/Card/Card';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useTheme } from '@/context/ThemeContext';
import { scale } from '@/theme/responsive';
import { StyleSheet, Text, View } from 'react-native';

const styles = StyleSheet.create({
  section: { marginBottom: scale(32) },
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  cardBody: { fontSize: 14, lineHeight: 20 },
});

export function CardShowcaseSection() {
  const { colors } = useTheme();
  return (
    <>
      <SectionTitle title="Cards" subtitle="Elevated container for content." />
      <View style={styles.section}>
        <Card padding="md" elevated>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Card title</Text>
          <Text style={[styles.cardBody, { color: colors.textSecondary }]}>
            Use Card for stats, lists, or any grouped content. Supports padding: sm, md, lg.
          </Text>
        </Card>
      </View>
    </>
  );
}
