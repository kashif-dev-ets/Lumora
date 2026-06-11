import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  Pressable,
  Alert,
  Share,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  Moon,
  Bell,
  Download,
  Trash2,
  Shield,
  Info,
  Star,
  Share2,
  ChevronRight,
  Palette,
} from 'lucide-react-native';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import GradientBackground from '../components/ui/GradientBackground';
import GlassCard from '../components/ui/GlassCard';
import PremiumButton from '../components/ui/PremiumButton';
import { useApp } from '../context/AppContext';
import { getAllDiariesUnfiltered, clearTable } from '../services/database';
import { showRewardedAd, setGdprConsent, getGdprConsent } from '../services/ads';
import { APP_NAME, APP_TAGLINE } from '../constants/env';
import { getThemeColors, fontFamily, fontSize, spacing } from '../theme';

function SettingRow({ icon: Icon, label, onPress, right, colors }) {
  return (
    <Pressable onPress={onPress} style={styles.row} disabled={!onPress}>
      <View style={[styles.iconWrap, { backgroundColor: '#8B5CF620' }]}>
        <Icon size={18} color="#A855F7" />
      </View>
      <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
      {right || (onPress && <ChevronRight size={18} color={colors.textMuted} />)}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const navigation = useNavigation();
  const {
    isDarkMode,
    toggleDarkMode,
    notificationsEnabled,
    toggleNotifications,
    premiumThemesUnlocked,
    unlockPremiumThemes,
    refresh,
  } = useApp();
  const colors = getThemeColors(isDarkMode);
  const [gdprConsent, setGdprConsentState] = useState(false);

  React.useEffect(() => {
    getGdprConsent().then(setGdprConsentState);
  }, []);

  const exportData = async () => {
    try {
      const entries = await getAllDiariesUnfiltered();
      const json = JSON.stringify(entries, null, 2);
      const path = `${FileSystem.cacheDirectory}lumora-export.json`;
      await FileSystem.writeAsStringAsync(path, json);
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(path);
      } else {
        Alert.alert('Export complete', 'Data saved to cache.');
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to export data.');
    }
  };

  const deleteData = () => {
    Alert.alert('Delete All Data', 'This cannot be undone. All journal entries will be permanently deleted.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await clearTable('diary');
          refresh();
          Alert.alert('Done', 'All entries have been deleted.');
        },
      },
    ]);
  };

  const unlockThemes = async () => {
    try {
      await showRewardedAd();
      await unlockPremiumThemes();
      Alert.alert('Unlocked!', 'Premium themes are now available.');
    } catch {
      Alert.alert('Ad not completed', 'Watch the full ad to unlock premium themes.');
    }
  };

  const shareApp = () => {
    Share.share({ message: `${APP_NAME} — ${APP_TAGLINE}` });
  };

  const rateApp = () => {
    Linking.openURL('https://apps.apple.com').catch(() => {});
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={[styles.title, { color: colors.text }]}>Settings</Text>

          <GlassCard style={styles.section}>
            <SettingRow
              icon={Moon}
              label="Dark Mode"
              colors={colors}
              right={
                <Switch
                  value={isDarkMode}
                  onValueChange={toggleDarkMode}
                  trackColor={{ false: '#334155', true: '#8B5CF6' }}
                  thumbColor="#FFFFFF"
                />
              }
            />
            <SettingRow
              icon={Bell}
              label="Notifications"
              colors={colors}
              right={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={toggleNotifications}
                  trackColor={{ false: '#334155', true: '#8B5CF6' }}
                  thumbColor="#FFFFFF"
                />
              }
            />
            <SettingRow
              icon={Shield}
              label="Personalized Ads (GDPR)"
              colors={colors}
              right={
                <Switch
                  value={gdprConsent}
                  onValueChange={async (v) => {
                    await setGdprConsent(v);
                    setGdprConsentState(v);
                  }}
                  trackColor={{ false: '#334155', true: '#8B5CF6' }}
                  thumbColor="#FFFFFF"
                />
              }
            />
          </GlassCard>

          {!premiumThemesUnlocked && (
            <GlassCard style={styles.section}>
              <SettingRow
                icon={Palette}
                label="Unlock Premium Themes"
                colors={colors}
                onPress={unlockThemes}
              />
            </GlassCard>
          )}

          <GlassCard style={styles.section}>
            <SettingRow icon={Download} label="Export Data" colors={colors} onPress={exportData} />
            <SettingRow icon={Trash2} label="Delete All Data" colors={colors} onPress={deleteData} />
            <SettingRow
              icon={Shield}
              label="Change PIN"
              colors={colors}
              onPress={() => navigation.navigate('EditPin')}
            />
          </GlassCard>

          <GlassCard style={styles.section}>
            <SettingRow icon={Star} label="Rate App" colors={colors} onPress={rateApp} />
            <SettingRow icon={Share2} label="Share App" colors={colors} onPress={shareApp} />
            <SettingRow icon={Info} label="About Lumora" colors={colors} onPress={() =>
              Alert.alert(APP_NAME, `${APP_TAGLINE}\n\nVersion 2.0.0`)
            } />
          </GlassCard>
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: spacing.base, paddingBottom: 100 },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], marginBottom: spacing.xl },
  section: { marginBottom: spacing.base, padding: 0 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  rowLabel: { flex: 1, fontFamily: fontFamily.medium, fontSize: fontSize.base },
});
