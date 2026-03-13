import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { PropsWithChildren } from 'react';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export function Collapsible({ children, title }: PropsWithChildren<{ title: string }>) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ThemedView>
      <Pressable
        style={styles.heading}
        onPress={() => setIsOpen((value) => !value)}
        accessibilityRole="button"
        accessibilityState={{ expanded: isOpen }}
      >
        <ThemedText type="defaultSemiBold">{title}</ThemedText>
        <IconSymbol
          name={isOpen ? 'chevron.right' : 'chevron.right'}
          size={18}
          color="gray"
          style={isOpen && styles.rotated}
        />
      </Pressable>
      {isOpen && <ThemedView style={styles.content}>{children}</ThemedView>}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    marginTop: 8,
  },
  rotated: {
    transform: [{ rotate: '90deg' }],
  },
});
