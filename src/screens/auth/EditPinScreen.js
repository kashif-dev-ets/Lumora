import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import GradientBackground from '../../components/ui/GradientBackground';
import DialPad from '../../components/ui/DialPad';
import SecureStoreService from '../../services/secureStore';
import { useApp } from '../../context/AppContext';
import { getThemeColors, fontFamily, fontSize, spacing } from '../../theme';

export default function EditPinScreen() {
  const navigation = useNavigation();
  const [pin, setPin] = useState('');
  const [step, setStep] = useState('current');
  const [newPin, setNewPin] = useState('');
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  const handlePress = async (value) => {
    if (value === 'backspace') {
      setPin((prev) => prev.slice(0, -1));
      return;
    }
    if (pin.length >= 4) return;

    const next = pin + value.toString();
    setPin(next);

    if (next.length < 4) return;

    if (step === 'current') {
      const stored = await SecureStoreService.getItem('pin');
      if (next === stored) {
        setPin('');
        setStep('new');
      } else {
        Alert.alert('Invalid PIN');
        setPin('');
      }
    } else if (step === 'new') {
      setNewPin(next);
      setPin('');
      setStep('confirm');
    } else {
      if (next === newPin) {
        await SecureStoreService.saveItem('pin', next);
        Alert.alert('Success', 'PIN updated.');
        navigation.goBack();
      } else {
        Alert.alert('PINs do not match');
        setPin('');
        setStep('new');
        setNewPin('');
      }
    }
  };

  const labels = {
    current: 'Enter current PIN',
    new: 'Enter new PIN',
    confirm: 'Confirm new PIN',
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <Text style={[styles.title, { color: colors.text }]}>{labels[step]}</Text>
        <Text style={[styles.pin, { color: colors.text }]}>{'*'.repeat(pin.length)}</Text>
        <DialPad onPress={handlePress} />
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fontFamily.semibold, fontSize: fontSize.lg, marginBottom: spacing['2xl'] },
  pin: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], letterSpacing: 8, marginBottom: spacing.xl },
});
