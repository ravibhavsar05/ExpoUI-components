import {
  BadgeShowcaseSection,
  ButtonVariantsSection,
  CardShowcaseSection,
  GradientButtonsSection,
  InputShowcaseSection,
  ThemeColorsSection,
} from '@/components/explore';
import { useTheme } from '@/context/ThemeContext';
import { scaleFont } from '@/theme/fontScale';
import { scale } from '@/theme/responsive';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: scale(24),
  },
  pageTitle: {
    fontSize: scaleFont(28),
    fontWeight: '800',
    marginBottom: scale(8),
  },
  pageSubtitle: {
    fontSize: scaleFont(14),
    marginBottom: scale(32),
  },
});

export default function ExploreScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: scale(24) + insets.top,
          paddingBottom: scale(48) + insets.bottom,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.pageTitle, { color: colors.text }]}>UI components</Text>
      <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>
        Reusable UI for your app. Copy or adapt these in your screens.
      </Text>

      <GradientButtonsSection />
      <ButtonVariantsSection />
      <CardShowcaseSection />
      <BadgeShowcaseSection />
      <InputShowcaseSection />
      <ThemeColorsSection />

    </ScrollView>
  );
}
