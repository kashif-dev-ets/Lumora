import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react-native';
import GradientBackground from '../components/ui/GradientBackground';
import GlassCard from '../components/ui/GlassCard';
import { getDiary, deleteDiaryById } from '../services/database';
import { useApp } from '../context/AppContext';
import { getMoodById } from '../constants/moods';
import { formatEntryDate } from '../utils/date';
import { getThemeColors, fontFamily, fontSize, spacing } from '../theme';

export default function DiaryDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { refresh, isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);
  const [entry, setEntry] = useState(null);

  useEffect(() => {
    getDiary(route.params.id)
      .then((data) => setEntry(data[0]))
      .catch(console.error);
  }, [route.params.id]);

  const handleDelete = () => {
    Alert.alert('Delete Entry', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteDiaryById(route.params.id);
          refresh();
          navigation.goBack();
        },
      },
    ]);
  };

  if (!entry) return <GradientBackground><View style={styles.flex} /></GradientBackground>;

  const mood = getMoodById(entry.mood);

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.topBar}>
          <Pressable onPress={() => navigation.goBack()}>
            <ArrowLeft size={22} color={colors.text} />
          </Pressable>
          <View style={styles.actions}>
            <Pressable onPress={() => navigation.navigate('EditEntry', { id: entry.id })} style={styles.actionBtn}>
              <Pencil size={20} color="#A855F7" />
            </Pressable>
            <Pressable onPress={handleDelete} style={styles.actionBtn}>
              <Trash2 size={20} color="#EF4444" />
            </Pressable>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scroll}>
          <GlassCard>
            <Text style={[styles.date, { color: colors.textMuted }]}>
              {formatEntryDate(entry.timestamp)}
            </Text>
            <View style={styles.moodRow}>
              <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              <Text style={[styles.moodLabel, { color: mood.color }]}>{mood.label}</Text>
            </View>
            <Text style={[styles.title, { color: colors.text }]}>
              {entry.title || 'Untitled entry'}
            </Text>
            <Text style={[styles.content, { color: colors.textSecondary }]}>
              {entry.content}
            </Text>
          </GlassCard>
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },
  actions: { flexDirection: 'row', gap: spacing.md },
  actionBtn: { padding: spacing.sm },
  scroll: { padding: spacing.base },
  date: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, marginBottom: spacing.sm },
  moodRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  moodEmoji: { fontSize: 24 },
  moodLabel: { fontFamily: fontFamily.medium, fontSize: fontSize.sm },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], marginBottom: spacing.base },
  content: { fontFamily: fontFamily.regular, fontSize: fontSize.lg, lineHeight: 28 },
});
