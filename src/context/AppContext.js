import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import SecureStoreService from '../services/secureStore';

const AppContext = createContext({});

export const AppProvider = ({ children }) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [username, setUsername] = useState('');
  const [isPinSet, setIsPinSet] = useState(false);
  const [isUsernameSet, setIsUsernameSet] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [premiumThemesUnlocked, setPremiumThemesUnlocked] = useState(false);
  const [todayMood, setTodayMood] = useState(null);
  const [isReady, setIsReady] = useState(false);

  const refresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const load = async () => {
      const [dark, name, pinExists, nameExists, onboarding, notif, premium] =
        await Promise.all([
          SecureStoreService.getItem('isDarkMode'),
          SecureStoreService.getItem('username'),
          SecureStoreService.itemExists('pin'),
          SecureStoreService.itemExists('username'),
          SecureStoreService.getItem('onboardingComplete'),
          SecureStoreService.getItem('notificationsEnabled'),
          SecureStoreService.getItem('premiumThemesUnlocked'),
        ]);

      if (dark !== null) setIsDarkMode(dark === 'true');
      if (name) setUsername(name);
      setIsPinSet(pinExists);
      setIsUsernameSet(nameExists);
      const onboardingDone = onboarding === 'true' || nameExists;
      setHasCompletedOnboarding(onboardingDone);
      if (nameExists && onboarding !== 'true') {
        await SecureStoreService.saveItem('onboardingComplete', 'true');
      }
      if (notif !== null) setNotificationsEnabled(notif === 'true');
      setPremiumThemesUnlocked(premium === 'true');
      setIsReady(true);
    };
    load();
  }, []);

  const toggleDarkMode = useCallback(async () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    await SecureStoreService.saveItem('isDarkMode', String(next));
  }, [isDarkMode]);

  const completeOnboarding = useCallback(async () => {
    setHasCompletedOnboarding(true);
    await SecureStoreService.saveItem('onboardingComplete', 'true');
  }, []);

  const saveUsername = useCallback(async (name) => {
    setUsername(name);
    setIsUsernameSet(true);
    await SecureStoreService.saveItem('username', name);
  }, []);

  const toggleNotifications = useCallback(async () => {
    const next = !notificationsEnabled;
    setNotificationsEnabled(next);
    await SecureStoreService.saveItem('notificationsEnabled', String(next));
  }, [notificationsEnabled]);

  const unlockPremiumThemes = useCallback(async () => {
    setPremiumThemesUnlocked(true);
    await SecureStoreService.saveItem('premiumThemesUnlocked', 'true');
  }, []);

  return (
    <AppContext.Provider
      value={{
        refreshKey,
        refresh,
        isDarkMode,
        toggleDarkMode,
        username,
        setUsername: saveUsername,
        isPinSet,
        setIsPinSet,
        isUsernameSet,
        hasCompletedOnboarding,
        completeOnboarding,
        notificationsEnabled,
        toggleNotifications,
        premiumThemesUnlocked,
        unlockPremiumThemes,
        todayMood,
        setTodayMood,
        isReady,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
