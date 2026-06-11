import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientBackground from '../../components/ui/GradientBackground';
import DialPad from '../../components/ui/DialPad';
import SecureStoreService from '../../services/secureStore';
import { useApp } from '../../context/AppContext';
import { getThemeColors, fontFamily, fontSize, spacing } from '../../theme';
import Logo from '../../assets/illustrations/Logo';

export default function CreatePinScreen() {
  const [pin, setPin] = useState('');
  const { setIsPinSet, isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  const handlePress = (value) => {
    if (value === 'backspace') {
      setPin((prev) => prev.slice(0, -1));
    } else if (pin.length < 4) {
      const newPin = pin + value.toString();
      setPin(newPin);
      if (newPin.length === 4) {
        SecureStoreService.saveItem('pin', newPin);
        setPin('');
        setIsPinSet(true);
      }
    }
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <Logo size={60} />
        <Text style={[styles.title, { color: colors.text }]}>Create your PIN</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          A 4-digit PIN keeps your journal private
        </Text>
        <Text style={[styles.pin, { color: colors.text }]}>{'*'.repeat(pin.length)}</Text>
        <DialPad onPress={handlePress} />
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize.xl, marginTop: spacing.xl },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, marginTop: spacing.sm, marginBottom: spacing['2xl'] },
  pin: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], letterSpacing: 8, marginBottom: spacing.xl },
});
