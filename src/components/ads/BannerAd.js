import React, { memo, useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { BannerAd as GoogleBannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { AD_UNITS, resolveAdUnitId } from '../../constants/env';
import { getGdprConsent } from '../../services/ads';

function BannerAd({ style }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    getGdprConsent().then(setShow);
  }, []);

  if (!show) return null;

  const unitId = resolveAdUnitId(AD_UNITS.BANNER, TestIds.BANNER);

  return (
    <View style={[styles.container, style]}>
      <GoogleBannerAd unitId={unitId} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 8 },
});

export default memo(BannerAd);
