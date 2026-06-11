import React, { memo } from 'react';
import { Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { palette, fontFamily, fontSize, radius, shadows } from '../../theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function PremiumButton({ title, onPress, variant = 'primary', style, textStyle, disabled }) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (variant === 'ghost') {
    return (
      <AnimatedPressable
        onPress={onPress}
        disabled={disabled}
        onPressIn={() => { scale.value = withSpring(0.96); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        style={[styles.ghost, animStyle, style, disabled && styles.disabled]}
      >
        <Text style={[styles.ghostText, textStyle]}>{title}</Text>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={disabled}
      onPressIn={() => { scale.value = withSpring(0.96); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      style={[animStyle, shadows.glow, style, disabled && styles.disabled]}
    >
      <LinearGradient
        colors={palette.accent.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Text style={[styles.text, textStyle]}>{title}</Text>
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  gradient: {
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
  },
  ghost: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  ghostText: {
    color: palette.accent.violet,
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
  },
  disabled: { opacity: 0.5 },
});

export default memo(PremiumButton);
