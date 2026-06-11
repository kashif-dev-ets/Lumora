import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientBackground from '../../components/ui/GradientBackground';
import PremiumButton from '../../components/ui/PremiumButton';
import Welcome from '../../assets/illustrations/Welcome';
import { useApp } from '../../context/AppContext';
import { getThemeColors, fontFamily, fontSize, spacing, radius } from '../../theme';
import { APP_NAME, APP_TAGLINE } from '../../constants/env';

export default function EditUsernameScreen() {
  const [name, setName] = useState('');
  const { setUsername, isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  const submit = () => {
    if (name.trim()) setUsername(name.trim());
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <Welcome width={200} height={160} />
        <Text style={[styles.title, { color: colors.text }]}>{APP_NAME}</Text>
        <Text style={[styles.tagline, { color: colors.textSecondary }]}>{APP_TAGLINE}</Text>
        <Text style={[styles.label, { color: colors.textMuted }]}>What should we call you?</Text>
        <TextInput
          style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
          placeholder="Your name"
          placeholderTextColor={colors.textMuted}
          value={name}
          onChangeText={setName}
          autoFocus
        />
        <PremiumButton title="Continue" onPress={submit} style={styles.btn} />
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing['2xl'] },
  title: { fontFamily: fontFamily.display, fontSize: fontSize['3xl'], marginTop: spacing.xl },
  tagline: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, textAlign: 'center', marginTop: spacing.sm, marginBottom: spacing['2xl'] },
  label: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, alignSelf: 'flex-start', marginBottom: spacing.sm },
  input: {
    width: '100%',
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.base,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    marginBottom: spacing.xl,
  },
  btn: { width: '100%' },
});
