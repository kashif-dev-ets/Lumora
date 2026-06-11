// CommonJS export so Gradle (react-native-google-mobile-ads app-json.gradle) can require() this file.
require('dotenv').config();

module.exports = {
  expo: {
    name: 'Lumora',
    slug: 'lumora',
    version: '2.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    splash: {
      image: './assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#0F172A',
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.innerly.wraplet',
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0F172A',
      },
      package: 'com.innerly.wraplet',
    },
    web: {
      favicon: './assets/favicon.png',
    },
    plugins: [
      'expo-secure-store',
      [
        'expo-font',
        {
          fonts: ['./assets/fonts/poppins.ttf'],
        },
      ],
      '@react-native-voice/voice',
    ],
    extra: {
      bannerAdUnitId: process.env.BANNER_AD_UNIT_ID || 'ca-app-pub-3940256099942544/6300978111',
      interstitialAdUnitId: process.env.INTERSTITIAL_AD_UNIT_ID || 'ca-app-pub-3940256099942544/1033173712',
      rewardedAdUnitId: process.env.REWARDED_AD_UNIT_ID || 'ca-app-pub-3940256099942544/5224354917',
      appOpenAdUnitId: process.env.APP_OPEN_AD_UNIT_ID || 'ca-app-pub-3940256099942544/3419835294',
      nativeAdUnitId: process.env.NATIVE_AD_UNIT_ID || '',
      useTestAds: process.env.EXPO_PUBLIC_USE_TEST_ADS === 'true',
      eas: {
        projectId: 'lumora-journal',
      },
    },
  },
  'react-native-google-mobile-ads': {
    android_app_id:
      process.env.EXPO_PUBLIC_ADMOB_ANDROID_APP_ID || 'ca-app-pub-8706753414337512~8864272778',
    ios_app_id:
      process.env.EXPO_PUBLIC_ADMOB_IOS_APP_ID || 'ca-app-pub-3940256099942544~1458002511',
  },
};
