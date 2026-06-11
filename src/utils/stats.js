import { MOODS } from '../constants/moods';

export const calculateStreak = (entries) => {
  if (!entries.length) return 0;

  const dates = new Set(
    entries.map((e) => {
      const d = new Date(Number(e.timestamp) * 1000);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    })
  );

  let streak = 0;
  const today = new Date();
  let check = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  while (dates.has(`${check.getFullYear()}-${check.getMonth()}-${check.getDate()}`)) {
    streak++;
    check.setDate(check.getDate() - 1);
  }

  return streak;
};

export const getMoodDistribution = (entries) => {
  const counts = {};
  MOODS.forEach((m) => { counts[m.id] = 0; });

  entries.forEach((e) => {
    const mood = e.mood || 'neutral';
    if (counts[mood] !== undefined) counts[mood]++;
    else counts.neutral++;
  });

  return MOODS.map((m) => ({
    name: m.label,
    count: counts[m.id],
    color: m.color,
    legendFontColor: '#94A3B8',
    legendFontSize: 12,
  })).filter((m) => m.count > 0);
};

export const getWeeklyMoodData = (entries) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 6);

  const moodValues = { happy: 5, calm: 4, neutral: 3, sad: 2, angry: 1 };
  const dailyScores = {};

  for (let i = 0; i < 7; i++) {
    const d = new Date(weekAgo);
    d.setDate(d.getDate() + i);
    dailyScores[days[d.getDay()]] = 0;
  }

  entries.forEach((e) => {
    const d = new Date(Number(e.timestamp) * 1000);
    if (d >= weekAgo) {
      const key = days[d.getDay()];
      const score = moodValues[e.mood] || 3;
      dailyScores[key] = Math.max(dailyScores[key], score);
    }
  });

  const labels = Object.keys(dailyScores);
  return {
    labels,
    datasets: [{ data: labels.map((l) => dailyScores[l] || 2) }],
  };
};

export const getMonthlyFrequency = (entries) => {
  const now = new Date();
  const weeks = ['W1', 'W2', 'W3', 'W4'];
  const counts = [0, 0, 0, 0];

  entries.forEach((e) => {
    const d = new Date(Number(e.timestamp) * 1000);
    if (d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) {
      const weekIndex = Math.min(Math.floor((d.getDate() - 1) / 7), 3);
      counts[weekIndex]++;
    }
  });

  return { labels: weeks, datasets: [{ data: counts.length ? counts : [0, 0, 0, 0] }] };
};
