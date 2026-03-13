import { useCallback } from 'react';
import { Pressable, Text } from 'react-native';
import Animated, {
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import type { QuickActionButtonProps } from './QuickActionButton.types';

export function QuickActionButton({ label, icon, index, styles }: QuickActionButtonProps) {
  const scaleVal = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleVal.value }],
  }));

  const onPressIn = useCallback(() => {
    scaleVal.value = withSpring(0.92);
  }, [scaleVal]);

  const onPressOut = useCallback(() => {
    scaleVal.value = withSpring(1);
  }, [scaleVal]);

  return (
    <Animated.View entering={FadeInUp.delay(500 + index * 50).springify()} style={animatedStyle}>
      <Pressable onPressIn={onPressIn} onPressOut={onPressOut} style={styles.quickAction}>
        <Text style={styles.quickActionIcon}>{icon}</Text>
        <Text style={styles.quickActionLabel}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}
