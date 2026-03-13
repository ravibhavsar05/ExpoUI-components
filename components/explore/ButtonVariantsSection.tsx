import { Button } from '@/components/Button/Button';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { scale } from '@/theme/responsive';
import { StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  row: { gap: scale(12), marginBottom: scale(32) },
});

export function ButtonVariantsSection() {
  return (
    <>
      <SectionTitle
        title="Button variants"
        subtitle="primary, secondary, outline, gradient."
      />
      <View style={styles.row}>
        <Button title="Primary" variant="primary" onPress={() => {}} />
        <Button title="Secondary" variant="secondary" onPress={() => {}} />
        <Button title="Outline" variant="outline" onPress={() => {}} />
      </View>
    </>
  );
}
