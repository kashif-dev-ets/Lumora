import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import OnboardingScreen from '../screens/OnboardingScreen';
import EditUsernameScreen from '../screens/auth/EditUsernameScreen';
import CreatePinScreen from '../screens/auth/CreatePinScreen';
import ValidatePinScreen from '../screens/auth/ValidatePinScreen';
import MainTabs from './MainTabs';
import DiaryDetailScreen from '../screens/DiaryDetailScreen';
import EditEntryScreen from '../screens/EditEntryScreen';
import EditPinScreen from '../screens/auth/EditPinScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isUsernameSet, isPinSet, hasCompletedOnboarding } = useApp();

  if (!hasCompletedOnboarding) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      </Stack.Navigator>
    );
  }

  if (!isUsernameSet) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="EditUsername" component={EditUsernameScreen} />
      </Stack.Navigator>
    );
  }

  if (!isPinSet) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="CreatePin" component={CreatePinScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="ValidatePin" component={ValidatePinScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="DiaryDetail" component={DiaryDetailScreen} />
      <Stack.Screen name="EditEntry" component={EditEntryScreen} />
      <Stack.Screen name="EditPin" component={EditPinScreen} />
    </Stack.Navigator>
  );
}
