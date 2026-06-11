import React, { useEffect, useState, useCallback, memo } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { Flame, BookOpen } from 'lucide-react-native';
import GradientBackground from '../components/ui/GradientBackground';
import GlassCard from '../components/ui/GlassCard';
import StatCard from '../components/ui/StatCard';
import BannerAd from '../components/ads/BannerAd';
import { useApp } from '../context/AppContext';
import { getAllDiariesUnfiltered } from '../services/database';
import { useStats } from '../hooks/useStats';
import { getThemeColors, fontFamily, fontSize, spacing } from '../theme';

const screenWidth = Dimensions.get('window').width - 32;

const chartConfig = {
  backgroundGradientFrom: '#1E293B',
  backgroundGradientTo: '#1E293B',
  color: (opacity = 1) => `rgba(168, 85, 247, ${opacity})`,
  labelColor: () => '#94A3B8',
  strokeWidth: 2,
  barPercentage: 0.6,
  propsForDots: { r: '4', strokeWidth: '2', stroke: '#A855F7' },
};

function AnalyticsScreen() {
  const { refreshKey, isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    getAllDiariesUnfiltered().then(setEntries).catch(console.error);
  }, [refreshKey]);

  const stats = useStats(entries);
  const hasMoodData = stats.moodDistribution.length > 0;

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Text style={[styles.title, { color: colors.text }]}>Analytics</Text>

          <View style={styles.statsRow}>
            <StatCard icon={Flame} label="Longest Streak" value={`${stats.streak} days`} delay={0} />
            <StatCard icon={BookOpen} label="Total Entries" value={stats.totalEntries} delay={100} />
          </View>

          {hasMoodData && (
            <GlassCard delay={200} style={styles.chartCard}>
              <Text style={[styles.chartTitle, { color: colors.text }]}>Mood Distribution</Text>
              <PieChart
                data={stats.moodDistribution}
                width={screenWidth - 32}
                height={180}
                chartConfig={chartConfig}
                accessor="count"
                backgroundColor="transparent"
                paddingLeft="15"
                absolute
              />
            </GlassCard>
          )}

          <GlassCard delay={300} style={styles.chartCard}>
            <Text style={[styles.chartTitle, { color: colors.text }]}>Weekly Mood</Text>
            <LineChart
              data={stats.weeklyMood}
              width={screenWidth - 32}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </GlassCard>

          <GlassCard delay={400} style={styles.chartCard}>
            <Text style={[styles.chartTitle, { color: colors.text }]}>Writing Frequency</Text>
            <BarChart
              data={stats.monthlyFrequency}
              width={screenWidth - 32}
              height={200}
              chartConfig={chartConfig}
              style={styles.chart}
              yAxisLabel=""
              yAxisSuffix=""
              showValuesOnTopOfBars
            />
          </GlassCard>

          <BannerAd />
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: spacing.base, paddingBottom: 100 },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], marginBottom: spacing.xl },
  statsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.base },
  chartCard: { marginBottom: spacing.base },
  chartTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.lg, marginBottom: spacing.md },
  chart: { borderRadius: 12, marginLeft: -8 },
});

export default memo(AnalyticsScreen);
