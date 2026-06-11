import React, { memo } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Delete } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useApp } from '../../context/AppContext';
import { getThemeColors, fontFamily, fontSize } from '../../theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const Key = memo(({ label, onPress, colors, isIcon }) => {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.9); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      style={[styles.key, animStyle, { backgroundColor: colors.surfaceElevated }]}
    >
      {isIcon ? <Delete size={20} color={colors.textSecondary} /> : (
        <Text style={[styles.keyText, { color: colors.text }]}>{label}</Text>
      )}
    </AnimatedPressable>
  );
});

function DialPad({ onPress }) {
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);
  const rows = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

  return (
    <View style={styles.container}>
      {rows.map((row, i) => (
        <View key={i} style={styles.row}>
          {row.map((n) => (
            <Key key={n} label={n} onPress={() => onPress(n)} colors={colors} />
          ))}
        </View>
      ))}
      <View style={styles.row}>
        <Key label="" onPress={() => onPress('backspace')} colors={colors} isIcon />
        <Key label={0} onPress={() => onPress(0)} colors={colors} />
        <View style={styles.spacer} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  row: { flexDirection: 'row', marginBottom: 12 },
  key: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  keyText: { fontFamily: fontFamily.semibold, fontSize: fontSize.xl },
  spacer: { width: 68, marginHorizontal: 10 },
});

export default memo(DialPad);
