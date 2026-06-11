import React, { memo } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { MOODS } from '../../constants/moods';
import { useApp } from '../../context/AppContext';
import { getThemeColors, fontFamily, fontSize, spacing, radius } from '../../theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const MoodItem = memo(({ mood, selected, onSelect, colors }) => {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={() => onSelect(mood.id)}
      onPressIn={() => { scale.value = withSpring(0.9); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      style={[
        styles.moodItem,
        animStyle,
        selected && { backgroundColor: mood.color + '30', borderColor: mood.color },
        !selected && { borderColor: colors.border },
      ]}
    >
      <Text style={styles.emoji}>{mood.emoji}</Text>
      <Text style={[styles.label, { color: selected ? mood.color : colors.textSecondary }]}>
        {mood.label}
      </Text>
    </AnimatedPressable>
  );
});

function MoodSelector({ value, onChange, compact = false }) {
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  return (
    <View style={[styles.container, compact && styles.compact]}>
      {MOODS.map((mood) => (
        <MoodItem
          key={mood.id}
          mood={mood}
          selected={value === mood.id}
          onSelect={onChange}
          colors={colors}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'space-between',
  },
  compact: { gap: spacing.xs },
  moodItem: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    minWidth: 58,
  },
  emoji: { fontSize: 24, marginBottom: 2 },
  label: { fontFamily: fontFamily.medium, fontSize: fontSize.xs },
});

export default memo(MoodSelector);
