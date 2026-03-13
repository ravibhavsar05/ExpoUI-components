import { DashboardContent } from '@/components/dashboard';
import { useTheme } from '@/context/ThemeContext';
import { scale, scaleVertical } from '@/theme/responsive';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScrollView, View } from 'react-native';

export default function HomeScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.backgroundDashboard }}
      contentContainerStyle={{
        padding: scale(24),
        paddingTop: scale(16) + insets.top,
        paddingBottom: scaleVertical(40) + insets.bottom,
      }}
      showsVerticalScrollIndicator={false}
    >
      <DashboardContent />
      <View style={{ height: scaleVertical(24) }} />
    </ScrollView>
  );
}
