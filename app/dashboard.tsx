import {
  createDashboardStyles,
  DashboardContent,
} from '@/components/dashboard';
import { useTheme } from '@/context/ThemeContext';
import { scaleVertical } from '@/theme/responsive';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const BOTTOM_PADDING = 48;

export default function DashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createDashboardStyles(colors), [colors]);

  const contentStyle = useMemo(
    () => [
      styles.content,
      { paddingBottom: scaleVertical(BOTTOM_PADDING) + insets.bottom },
    ],
    [styles, insets.bottom]
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={contentStyle}
      showsVerticalScrollIndicator={false}
    >
      <DashboardContent />
      <Pressable
        style={styles.backButton}
        onPress={() => router.replace('/(tabs)/explore')}
        accessibilityRole="button"
        accessibilityLabel="Back to Explore"
      >
        <Text style={styles.backButtonText}>← Back to Explore</Text>
      </Pressable>
    </ScrollView>
  );
}
