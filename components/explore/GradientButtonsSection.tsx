import { Button } from '@/components/Button/Button';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { scale } from '@/theme/responsive';
import { StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  row: { gap: scale(12), marginBottom: scale(32) },
});

export function GradientButtonsSection() {
  return (
    <>
      <SectionTitle
        title="Gradient buttons"
        subtitle="Primary → secondary gradient. Use for main CTAs."
      />
      <View style={styles.row}>
        <Button title="Primary action" variant="gradient" onPress={() => {}} />
        <Button title="Secondary" variant="gradient" size="md" onPress={() => {}} />
        <Button title="Large" variant="gradient" size="lg" onPress={() => {}} />
      </View>
    </>
  );
}
