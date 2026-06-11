import React, { memo, useEffect } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { palette } from '../../theme';

const { width, height } = Dimensions.get('window');

const Particle = memo(({ x, y, size, delay, color }) => {
  const opacity = useSharedValue(0.15);
  const translateY = useSharedValue(0);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.45, { duration: 3000 + delay, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    translateY.value = withRepeat(
      withTiming(-20, { duration: 4000 + delay, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.particle,
        { left: x, top: y, width: size, height: size, borderRadius: size / 2, backgroundColor: color },
        style,
      ]}
    />
  );
});

const PARTICLES = [
  { x: width * 0.1, y: height * 0.15, size: 6, delay: 0, color: palette.accent.violet },
  { x: width * 0.85, y: height * 0.2, size: 4, delay: 500, color: palette.accent.pink },
  { x: width * 0.7, y: height * 0.6, size: 5, delay: 1000, color: palette.accent.purple },
  { x: width * 0.2, y: height * 0.7, size: 3, delay: 1500, color: palette.accent.violet },
  { x: width * 0.5, y: height * 0.85, size: 4, delay: 800, color: palette.accent.pink },
];

function FloatingParticles() {
  return (
    <>
      {PARTICLES.map((p, i) => (
        <Particle key={i} {...p} />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  particle: { position: 'absolute' },
});

export default memo(FloatingParticles);
