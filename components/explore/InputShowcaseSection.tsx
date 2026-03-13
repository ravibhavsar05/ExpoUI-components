import { Input } from '@/components/Input/Input';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { scale } from '@/theme/responsive';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  inputSection: { gap: scale(12), marginBottom: scale(32) },
});

export function InputShowcaseSection() {
  const [inputValue, setInputValue] = useState('');
  return (
    <>
      <SectionTitle
        title="Input"
        subtitle="Text field with optional error state."
      />
      <View style={styles.inputSection}>
        <Input
          value={inputValue}
          onChangeText={setInputValue}
          placeholder="Placeholder text"
        />
        <Input placeholder="Disabled" disabled />
        <Input placeholder="Error state" error="This field is required" />
      </View>
    </>
  );
}
