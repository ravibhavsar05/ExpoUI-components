import { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import type { ProgressBarProps } from './ProgressBar.types';

export function ProgressBar({ label, value, index, styles }: ProgressBarProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(value, { duration: 800 });
  }, [value, progress]);

  const animatedBar = useAnimatedStyle(() => ({
    transform: [{ scaleX: progress.value }],
  }));

  return (
    <Animated.View entering={FadeInUp.delay(400 + index * 60).springify()} style={styles.progressRow}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressLabel}>{label}</Text>
        <Text style={styles.progressPct}>{Math.round(value * 100)}%</Text>
      </View>
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, animatedBar]} />
      </View>
    </Animated.View>
  );
}
