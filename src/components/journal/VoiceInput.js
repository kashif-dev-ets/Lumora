import React, { memo, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Voice from '@react-native-voice/voice';
import { Mic, Square } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { useApp } from '../../context/AppContext';
import { getThemeColors, fontFamily, fontSize, spacing, radius } from '../../theme';

function VoiceInput({ onTranscript }) {
  const [listening, setListening] = useState(false);
  const { isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);
  const pulse = useSharedValue(1);

  useEffect(() => {
    Voice.onSpeechResults = (e) => {
      if (e.value?.[0]) onTranscript(e.value[0]);
    };
    Voice.onSpeechError = () => setListening(false);
    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, [onTranscript]);

  useEffect(() => {
    pulse.value = listening
      ? withRepeat(withTiming(1.15, { duration: 600 }), -1, true)
      : 1;
  }, [listening]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  const toggle = async () => {
    if (listening) {
      await Voice.stop();
      setListening(false);
    } else {
      await Voice.start('en-US');
      setListening(true);
    }
  };

  return (
    <View style={styles.wrap}>
      <Animated.View style={animStyle}>
        <Pressable
          onPress={toggle}
          style={[styles.btn, { backgroundColor: listening ? '#EF4444' : '#8B5CF6' }]}
        >
          {listening ? <Square size={18} color="#FFF" /> : <Mic size={18} color="#FFF" />}
        </Pressable>
      </Animated.View>
      <Text style={[styles.hint, { color: colors.textMuted }]}>
        {listening ? 'Listening... tap to stop' : 'Voice input'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.base, marginBottom: spacing.md, gap: spacing.sm },
  btn: { width: 40, height: 40, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  hint: { fontFamily: fontFamily.regular, fontSize: fontSize.sm },
});

export default memo(VoiceInput);
