import { useMemo } from 'react';
import {
  calculateStreak,
  getMoodDistribution,
  getWeeklyMoodData,
  getMonthlyFrequency,
} from '../utils/stats';

export const useStats = (entries) =>
  useMemo(
    () => ({
      totalEntries: entries.length,
      streak: calculateStreak(entries),
      moodDistribution: getMoodDistribution(entries),
      weeklyMood: getWeeklyMoodData(entries),
      monthlyFrequency: getMonthlyFrequency(entries),
    }),
    [entries]
  );
