import React, { memo } from 'react';
import { Text, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { ChevronRight } from 'lucide-react-native';
import { useApp } from '../../context/AppContext';
import { getThemeColors, fontFamily, fontSize, spacing, radius } from '../../theme';
import { getMoodById } from '../../constants/moods';
import { formatEntryDate } from '../../utils/date';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function EntryCard({ entry, onPress, index = 0 }) {
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);
  const mood = getMoodById(entry.mood);

  return (
    <AnimatedPressable
      entering={FadeInRight.delay(index * 80).springify()}
      onPress={() => onPress(entry.id)}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View style={[styles.moodBadge, { backgroundColor: mood.color + '25' }]}>
        <Text style={styles.emoji}>{mood.emoji}</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.date, { color: colors.textMuted }]}>
          {formatEntryDate(entry.timestamp)}
        </Text>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {entry.title || 'Untitled entry'}
        </Text>
        <Text style={[styles.preview, { color: colors.textSecondary }]} numberOfLines={2}>
          {entry.content}
        </Text>
      </View>
      <ChevronRight size={18} color={colors.textMuted} />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.base,
    borderRadius: radius.md,
    borderWidth: 1,
    marginBottom: spacing.md,
  },
  moodBadge: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  emoji: { fontSize: 22 },
  content: { flex: 1 },
  date: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, marginBottom: 2 },
  title: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, marginBottom: 4 },
  preview: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20 },
});

export default memo(EntryCard);
