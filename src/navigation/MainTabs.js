import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { Home, Clock, BarChart2, Settings } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PenLine } from 'lucide-react-native';
import HomeScreen from '../screens/HomeScreen';
import TimelineScreen from '../screens/TimelineScreen';
import JournalScreen from '../screens/JournalScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { useApp } from '../context/AppContext';
import { getThemeColors, radius } from '../theme';

const Tab = createBottomTabNavigator();

function TabBar({ state, descriptors, navigation }) {
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  const tabs = [
    { name: 'Home', icon: Home },
    { name: 'Timeline', icon: Clock },
    { name: 'Journal', icon: PenLine, isFab: true },
    { name: 'Analytics', icon: BarChart2 },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <BlurView
      intensity={60}
      tint={isDarkMode ? 'dark' : 'light'}
      style={[styles.tabBar, { borderColor: colors.glassBorder }]}
    >
      {tabs.map((tab, index) => {
        const isFocused = state.index === index;
        const Icon = tab.icon;

        if (tab.isFab) {
          return (
            <Pressable
              key={tab.name}
              onPress={() => navigation.navigate('Journal')}
              style={styles.fabWrap}
            >
              <LinearGradient colors={['#8B5CF6', '#EC4899']} style={styles.fab}>
                <Icon size={22} color="#FFFFFF" />
              </LinearGradient>
            </Pressable>
          );
        }

        return (
          <Pressable
            key={tab.name}
            onPress={() => navigation.navigate(tab.name)}
            style={styles.tab}
          >
            <Icon size={22} color={isFocused ? '#A855F7' : colors.textMuted} />
          </Pressable>
        );
      })}
    </BlurView>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Timeline" component={TimelineScreen} />
      <Tab.Screen name="Journal" component={JournalScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: radius.xl,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    overflow: 'hidden',
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 4 },
  fabWrap: { marginTop: -28 },
  fab: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
