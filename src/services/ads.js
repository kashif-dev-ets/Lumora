import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  InterstitialAd,
  RewardedAd,
  AppOpenAd,
  AdEventType,
  RewardedAdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';
import { AD_UNITS, resolveAdUnitId } from '../constants/env';

const SAVE_COUNT_KEY = 'lumora_journal_save_count';
const GDPR_CONSENT_KEY = 'lumora_gdpr_consent';
const INTERSTITIAL_FREQUENCY = 5;

let interstitialAd = null;
let hasShownAppOpenThisSession = false;

export const initializeAds = async () => {
  try {
    const { default: mobileAds } = await import('react-native-google-mobile-ads');
    await mobileAds().initialize();
    loadInterstitial();
  } catch (e) {
    console.warn('AdMob init skipped:', e.message);
  }
};

export const setGdprConsent = async (consented) => {
  await AsyncStorage.setItem(GDPR_CONSENT_KEY, consented ? 'true' : 'false');
};

export const getGdprConsent = async () => {
  const value = await AsyncStorage.getItem(GDPR_CONSENT_KEY);
  return value === 'true';
};

const loadInterstitial = () => {
  interstitialAd = InterstitialAd.createForAdRequest(
    resolveAdUnitId(AD_UNITS.INTERSTITIAL, TestIds.INTERSTITIAL)
  );
  interstitialAd.load();
};

export const onJournalSave = async () => {
  const consented = await getGdprConsent();
  if (!consented) return;

  const countStr = await AsyncStorage.getItem(SAVE_COUNT_KEY);
  const count = (parseInt(countStr, 10) || 0) + 1;
  await AsyncStorage.setItem(SAVE_COUNT_KEY, String(count));

  if (count % INTERSTITIAL_FREQUENCY !== 0) return;
  if (!interstitialAd) loadInterstitial();

  return new Promise((resolve) => {
    const showAd = () => {
      interstitialAd.show().catch(() => {});
      resolve();
    };

    if (interstitialAd.loaded) {
      showAd();
    } else {
      const unsub = interstitialAd.addAdEventListener(AdEventType.LOADED, () => {
        unsub();
        showAd();
      });
      interstitialAd.load();
      setTimeout(resolve, 2000);
    }

    interstitialAd.addAdEventListener(AdEventType.CLOSED, () => {
      loadInterstitial();
    });
  });
};

export const showRewardedAd = () =>
  new Promise((resolve, reject) => {
    const rewardedAd = RewardedAd.createForAdRequest(
      resolveAdUnitId(AD_UNITS.REWARDED, TestIds.REWARDED)
    );

    const cleanup = (unsubs) => unsubs.forEach((u) => u());

    const unsubs = [];

    unsubs.push(
      rewardedAd.addAdEventListener(RewardedAdEventType.LOADED, () => {
        rewardedAd.show();
      })
    );

    unsubs.push(
      rewardedAd.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
        cleanup(unsubs);
        resolve(true);
      })
    );

    unsubs.push(
      rewardedAd.addAdEventListener(AdEventType.CLOSED, () => {
        cleanup(unsubs);
        reject(new Error('Ad closed'));
      })
    );

    rewardedAd.load();
  });

export const showAppOpenAdOnColdStart = async () => {
  if (hasShownAppOpenThisSession) return;
  const consented = await getGdprConsent();
  if (!consented) return;

  hasShownAppOpenThisSession = true;

  const appOpenAd = AppOpenAd.createForAdRequest(
    resolveAdUnitId(AD_UNITS.APP_OPEN, TestIds.APP_OPEN)
  );

  return new Promise((resolve) => {
    const unsub = appOpenAd.addAdEventListener(AdEventType.LOADED, () => {
      appOpenAd.show().catch(() => {});
      unsub();
      resolve();
    });
    appOpenAd.load();
    setTimeout(resolve, 3000);
  });
};
