import { Badge } from '@/components/Badge/Badge';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { scale } from '@/theme/responsive';
import { StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(8),
    marginBottom: scale(32),
  },
});

export function BadgeShowcaseSection() {
  return (
    <>
      <SectionTitle title="Badges" subtitle="Status and labels." />
      <View style={styles.badgeRow}>
        <Badge variant="default">Default</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
        <Badge variant="success" size="sm">Small</Badge>
      </View>
    </>
  );
}
