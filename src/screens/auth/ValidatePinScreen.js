import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import GradientBackground from '../../components/ui/GradientBackground';
import DialPad from '../../components/ui/DialPad';
import SecureStoreService from '../../services/secureStore';
import { useApp } from '../../context/AppContext';
import { getThemeColors, fontFamily, fontSize, spacing } from '../../theme';
import Logo from '../../assets/illustrations/Logo';

export default function ValidatePinScreen() {
  const navigation = useNavigation();
  const [pin, setPin] = useState('');
  const [storedPin, setStoredPin] = useState('');
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  useEffect(() => {
    SecureStoreService.getItem('pin').then((p) => { if (p) setStoredPin(p); });
  }, []);

  const handlePress = (value) => {
    if (value === 'backspace') {
      setPin((prev) => prev.slice(0, -1));
    } else if (pin.length < 4) {
      const newPin = pin + value.toString();
      setPin(newPin);
      if (newPin.length === 4) {
        if (newPin === storedPin) {
          navigation.replace('MainTabs');
        } else {
          Alert.alert('Invalid PIN', 'Please try again.');
          setPin('');
        }
      }
    }
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <Logo size={60} />
        <Text style={[styles.title, { color: colors.text }]}>Welcome back</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Enter your 4-digit PIN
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
