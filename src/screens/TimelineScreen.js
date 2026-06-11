import React, { useEffect, useState, useCallback, memo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import GradientBackground from '../components/ui/GradientBackground';
import EntryCard from '../components/journal/EntryCard';
import { ILLUSTRATIONS } from '../assets/illustrations';
import { useApp } from '../context/AppContext';
import { getAllDiariesUnfiltered } from '../services/database';
import { groupEntriesByTime } from '../utils/date';
import { getThemeColors, fontFamily, fontSize, spacing } from '../theme';

const EmptyJournal = ILLUSTRATIONS.journal;

function TimelineScreen() {
  const navigation = useNavigation();
  const { refreshKey, isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);
  const [groups, setGroups] = useState([]);

  const load = useCallback(() => {
    getAllDiariesUnfiltered()
      .then((entries) => setGroups(groupEntriesByTime(entries)))
      .catch(console.error);
  }, []);

  useEffect(() => { load(); }, [refreshKey, load]);

  if (!groups.length) {
    return (
      <GradientBackground>
        <SafeAreaView style={styles.container}>
          <Text style={[styles.title, { color: colors.text }]}>Timeline</Text>
          <View style={styles.empty}>
            <EmptyJournal width={180} height={140} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Your memories will appear here
            </Text>
          </View>
        </SafeAreaView>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container} edges={['top']}>
        <Text style={[styles.title, { color: colors.text }]}>Timeline</Text>
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {groups.map((group) => (
            <View key={group.title}>
              <Text style={[styles.groupTitle, { color: colors.textMuted }]}>
                {group.title}
              </Text>
              {group.data.map((entry, i) => (
                <EntryCard
                  key={entry.id}
                  entry={entry}
                  index={i}
                  onPress={(id) => navigation.navigate('DiaryDetail', { id })}
                />
              ))}
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing.base },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    marginVertical: spacing.base,
  },
  list: { paddingBottom: 100 },
  groupTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontFamily: fontFamily.regular, fontSize: fontSize.base, marginTop: spacing.xl },
});

export default memo(TimelineScreen);
