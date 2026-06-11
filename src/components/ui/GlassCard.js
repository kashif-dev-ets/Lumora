import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useApp } from '../../context/AppContext';
import { getThemeColors, radius, shadows } from '../../theme';
import Animated, { FadeInDown } from 'react-native-reanimated';

function GlassCard({ children, style, delay = 0, intensity = 40 }) {
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(500).springify()} style={[styles.wrapper, shadows.md, style]}>
      <BlurView
        intensity={intensity}
        tint={isDarkMode ? 'dark' : 'light'}
        style={[styles.card, { borderColor: colors.glassBorder, backgroundColor: colors.glass }]}
      >
        {children}
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { borderRadius: radius.md, overflow: 'hidden' },
  card: {
    borderRadius: radius.md,
    borderWidth: 1,
    padding: 16,
  },
});

export default memo(GlassCard);
