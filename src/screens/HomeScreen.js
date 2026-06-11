import React, { useEffect, useState, useCallback, memo } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PenLine, Flame, BookOpen, Moon, Sun } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import GradientBackground from '../components/ui/GradientBackground';
import GlassCard from '../components/ui/GlassCard';
import MoodSelector from '../components/ui/MoodSelector';
import EntryCard from '../components/journal/EntryCard';
import StatCard from '../components/ui/StatCard';
import BannerAd from '../components/ads/BannerAd';
import { useApp } from '../context/AppContext';
import { getAllDiariesUnfiltered } from '../services/database';
import { useStats } from '../hooks/useStats';
import { getGreeting } from '../utils/greetings';
import { formatDisplayDate } from '../utils/date';
import { getMoodById } from '../constants/moods';
import { getThemeColors, fontFamily, fontSize, spacing } from '../theme';

function HomeScreen() {
  const navigation = useNavigation();
  const { isDarkMode, toggleDarkMode, username, refreshKey, todayMood, setTodayMood } = useApp();
  const colors = getThemeColors(isDarkMode);
  const [entries, setEntries] = useState([]);

  const load = useCallback(() => {
    getAllDiariesUnfiltered()
      .then(setEntries)
      .catch(console.error);
  }, []);

  useEffect(() => { load(); }, [refreshKey, load]);

  const stats = useStats(entries);
  const recentEntries = entries.slice(0, 5);
  const moodSummary = todayMood ? getMoodById(todayMood) : null;

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <View>
              <Text style={[styles.greeting, { color: colors.text }]}>
                {getGreeting(username)}
              </Text>
              <Text style={[styles.date, { color: colors.textMuted }]}>
                {formatDisplayDate()}
              </Text>
              {moodSummary && (
                <Text style={[styles.moodSummary, { color: moodSummary.color }]}>
                  Feeling {moodSummary.label.toLowerCase()} {moodSummary.emoji}
                </Text>
              )}
            </View>
            <Pressable onPress={toggleDarkMode} style={styles.themeBtn}>
              {isDarkMode ? (
                <Sun size={22} color="#A855F7" />
              ) : (
                <Moon size={22} color="#A855F7" />
              )}
            </Pressable>
          </View>

          <GlassCard delay={100} style={styles.moodCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>How are you feeling?</Text>
            <MoodSelector value={todayMood} onChange={setTodayMood} compact />
          </GlassCard>

          <View style={styles.statsRow}>
            <StatCard icon={Flame} label="Writing Streak" value={`${stats.streak} days`} delay={200} />
            <StatCard icon={BookOpen} label="Total Entries" value={stats.totalEntries} delay={300} />
          </View>

          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Entries</Text>
            <Pressable onPress={() => navigation.navigate('Timeline')}>
              <Text style={styles.seeAll}>See all</Text>
            </Pressable>
          </View>

          {recentEntries.length > 0 ? (
            recentEntries.map((entry, i) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                index={i}
                onPress={(id) => navigation.navigate('DiaryDetail', { id })}
              />
            ))
          ) : (
            <GlassCard delay={400}>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                No entries yet. Start your journaling journey!
              </Text>
            </GlassCard>
          )}

          <Pressable
            style={styles.quickAdd}
            onPress={() => navigation.navigate('Journal', { mood: todayMood })}
          >
            <PenLine size={20} color="#FFFFFF" />
            <Text style={styles.quickAddText}>Quick Add Entry</Text>
          </Pressable>

          <BannerAd />
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: spacing.base, paddingBottom: 100 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xl,
  },
  greeting: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'] },
  date: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, marginTop: 4 },
  moodSummary: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, marginTop: 6 },
  themeBtn: { padding: spacing.sm },
  moodCard: { marginBottom: spacing.base },
  sectionTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.lg, marginBottom: spacing.md },
  statsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  seeAll: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: '#A855F7' },
  emptyText: { fontFamily: fontFamily.regular, fontSize: fontSize.base, textAlign: 'center' },
  quickAdd: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8B5CF6',
    padding: spacing.base,
    borderRadius: 16,
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  quickAddText: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: '#FFFFFF' },
});

export default memo(HomeScreen);
