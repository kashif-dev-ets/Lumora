import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../../context/AppContext';
import { palette } from '../../theme';
import FloatingParticles from '../effects/FloatingParticles';

function GradientBackground({ children, style }) {
  const { isDarkMode } = useApp();
  const colors = isDarkMode
    ? [palette.dark.primary, palette.dark.secondary, '#1a1040']
    : [palette.light.secondary, palette.light.primary, '#F3E8FF'];

  return (
    <View style={[styles.container, style]}>
      <LinearGradient colors={colors} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
      <FloatingParticles />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default memo(GradientBackground);
