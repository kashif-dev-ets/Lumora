const { withAndroidManifest, AndroidConfig } = require('@expo/config-plugins');

const ADMOB_APP_ID_META = 'com.google.android.gms.ads.APPLICATION_ID';

module.exports = function withAdMobAndroid(config) {
  require('dotenv').config();

  const androidAppId =
    process.env.EXPO_PUBLIC_ADMOB_ANDROID_APP_ID ||
    'ca-app-pub-8706753414337512~8864272778';

  return withAndroidManifest(config, (modConfig) => {
    const manifest = modConfig.modResults;

    if (!manifest.manifest.$['xmlns:tools']) {
      manifest.manifest.$['xmlns:tools'] = 'http://schemas.android.com/tools';
    }

    const mainApplication = AndroidConfig.Manifest.getMainApplicationOrThrow(manifest);
    const metaData = mainApplication['meta-data'] ?? [];

    mainApplication['meta-data'] = metaData.filter(
      (item) => item.$['android:name'] !== ADMOB_APP_ID_META
    );

    mainApplication['meta-data'].push({
      $: {
        'android:name': ADMOB_APP_ID_META,
        'android:value': androidAppId,
        'tools:replace': 'android:value',
      },
    });

    return modConfig;
  });
};
