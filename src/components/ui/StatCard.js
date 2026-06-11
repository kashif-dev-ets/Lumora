import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GlassCard from './GlassCard';
import { useApp } from '../../context/AppContext';
import { getThemeColors, fontFamily, fontSize } from '../../theme';

function StatCard({ icon: Icon, label, value, delay = 0 }) {
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  return (
    <GlassCard delay={delay} style={styles.card}>
      {Icon && <Icon size={22} color="#A855F7" style={styles.icon} />}
      <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.label, { color: colors.textMuted }]}>{label}</Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: '45%', marginBottom: 0 },
  icon: { marginBottom: 8 },
  value: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'] },
  label: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, marginTop: 4 },
});

export default memo(StatCard);
