import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra ?? {};

/** When true, Google test ad units are used (set EXPO_PUBLIC_USE_TEST_ADS=true in .env). */
export const USE_TEST_ADS = extra.useTestAds === true;

export const AD_UNITS = {
  BANNER: extra.bannerAdUnitId,
  INTERSTITIAL: extra.interstitialAdUnitId,
  REWARDED: extra.rewardedAdUnitId,
  APP_OPEN: extra.appOpenAdUnitId,
  NATIVE: extra.nativeAdUnitId,
};

/** Real IDs from app.config extra by default; test IDs only when USE_TEST_ADS is enabled. */
export const resolveAdUnitId = (productionId, testId) =>
  USE_TEST_ADS ? testId : productionId || testId;

export const APP_TAGLINE = 'Your private space for thoughts, moods and memories.';
export const APP_NAME = 'Lumora';
