import { Card } from '@/components/Card/Card';
import { useCallback } from 'react';
import { Pressable, Text } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import type { StatCardProps } from './StatCard.types';

export function StatCard({ label, value, change, positive, index, styles }: StatCardProps) {
  const scaleVal = useSharedValue(1);

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleVal.value }],
  }));

  const onPressIn = useCallback(() => {
    scaleVal.value = withSpring(0.98, { damping: 15 });
  }, [scaleVal]);

  const onPressOut = useCallback(() => {
    scaleVal.value = withSpring(1);
  }, [scaleVal]);

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 80).springify().damping(14)}
      style={[styles.statCardWrapper, animatedCardStyle]}
    >
      <Pressable onPressIn={onPressIn} onPressOut={onPressOut}>
        <Card padding="md" elevated>
          <Text style={styles.statLabel}>{label}</Text>
          <Text style={styles.statValue}>{value}</Text>
          <Text style={[styles.statChange, positive ? styles.positive : styles.negative]}>
            {change} from last month
          </Text>
        </Card>
      </Pressable>
    </Animated.View>
  );
}
