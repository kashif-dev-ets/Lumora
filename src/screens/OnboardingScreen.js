import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, FlatList } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientBackground from '../components/ui/GradientBackground';
import PremiumButton from '../components/ui/PremiumButton';
import { ONBOARDING_SLIDES } from '../constants/onboarding';
import { ILLUSTRATIONS } from '../assets/illustrations';
import { useApp } from '../context/AppContext';
import { getThemeColors, fontFamily, fontSize, spacing } from '../theme';

const { width } = Dimensions.get('window');

function Slide({ item }) {
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);
  const Illustration = ILLUSTRATIONS[item.illustration];

  return (
    <View style={[styles.slide, { width }]}>
      <Animated.View entering={FadeIn.duration(600)} style={styles.illustration}>
        {Illustration && <Illustration width={220} height={180} />}
      </Animated.View>
      <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{item.subtitle}</Text>
    </View>
  );
}

export default function OnboardingScreen() {
  const { completeOnboarding } = useApp();
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  const isLast = index === ONBOARDING_SLIDES.length - 1;

  const goNext = () => {
    if (isLast) {
      completeOnboarding();
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    setIndex(index + 1);
  };

  const skip = () => completeOnboarding();

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <PremiumButton title="Skip" variant="ghost" onPress={skip} />
        </View>

        <FlatList
          ref={listRef}
          data={ONBOARDING_SLIDES}
          renderItem={({ item }) => <Slide item={item} />}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const i = Math.round(e.nativeEvent.contentOffset.x / width);
            setIndex(i);
          }}
        />

        <View style={styles.footer}>
          <View style={styles.dots}>
            {ONBOARDING_SLIDES.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  { backgroundColor: i === index ? '#A855F7' : colors.border },
                  i === index && styles.dotActive,
                ]}
              />
            ))}
          </View>
          <PremiumButton
            title={isLast ? 'Get Started' : 'Continue'}
            onPress={goNext}
            style={styles.cta}
          />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: 'flex-end', paddingHorizontal: spacing.base },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing['2xl'],
  },
  illustration: { marginBottom: spacing['2xl'] },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: spacing.xl, gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotActive: { width: 24 },
  cta: { width: '100%' },
});
