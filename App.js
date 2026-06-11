import 'react-native-gesture-handler';
import React, { useState, useEffect, useCallback } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { Manrope_700Bold } from '@expo-google-fonts/manrope';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AppProvider, useApp } from './src/context/AppContext';
import RootNavigator from './src/navigation/RootNavigator';
import SplashScreenComponent from './src/screens/SplashScreen';
import { initializeDatabase } from './src/services/database';
import { initializeAds, showAppOpenAdOnColdStart } from './src/services/ads';

SplashScreen.preventAutoHideAsync();

function AppContent() {
  const { isDarkMode, isReady } = useApp();
  const [showSplash, setShowSplash] = useState(true);

  const onSplashFinish = useCallback(() => {
    setShowSplash(false);
    SplashScreen.hideAsync();
    showAppOpenAdOnColdStart().catch(() => {});
  }, []);

  const navTheme = isDarkMode
    ? { ...DarkTheme, colors: { ...DarkTheme.colors, background: '#0F172A' } }
    : { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: '#F8FAFC' } };

  if (!isReady) return null;

  if (showSplash) {
    return <SplashScreenComponent onFinish={onSplashFinish} />;
  }

  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer theme={navTheme}>
        <RootNavigator />
      </NavigationContainer>
    </>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Manrope_700Bold,
  });

  useEffect(() => {
    initializeDatabase();
    initializeAds();
  }, []);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </GestureHandlerRootView>
  );
}
