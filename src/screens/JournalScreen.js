import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Check, ArrowLeft } from 'lucide-react-native';
import { Pressable } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import GradientBackground from '../components/ui/GradientBackground';
import MoodSelector from '../components/ui/MoodSelector';
import { insertDiary } from '../services/database';
import { onJournalSave } from '../services/ads';
import { useApp } from '../context/AppContext';
import VoiceInput from '../components/journal/VoiceInput';
import { getMonthName, countWords } from '../utils/date';
import { getThemeColors, fontFamily, fontSize, spacing, radius } from '../theme';

export default function JournalScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { refresh, isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState(route.params?.mood || 'neutral');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const saveTimer = useRef(null);

  const wordCount = countWords(content);

  const handleContentChange = (text) => {
    setContent(text);
    setSaved(false);
    if (saveTimer.current) clearTimeout(saveTimer.current);
  };

  const save = useCallback(async () => {
    if (!content.trim() && !title.trim()) return;
    setSaving(true);

    const date = new Date();
    try {
      await insertDiary(
        title,
        content,
        mood,
        date.getFullYear(),
        date.getMonth() + 1,
        date.getDate(),
        date.getHours(),
        date.getMinutes(),
        getMonthName(date.getMonth()),
        Math.floor(date.getTime() / 1000)
      );
      setSaved(true);
      refresh();
      await onJournalSave().catch(() => {});
      navigation.navigate('Home');
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  }, [title, content, mood, refresh, navigation]);

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container} edges={['top']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.topBar}>
            <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
              <ArrowLeft size={22} color={colors.text} />
            </Pressable>
            <View style={styles.saveIndicator}>
              {saving ? (
                <Text style={[styles.saveText, { color: colors.textMuted }]}>Saving...</Text>
              ) : saved ? (
                <Animated.View entering={FadeIn} style={styles.savedRow}>
                  <Check size={14} color="#22C55E" />
                  <Text style={styles.savedText}>Saved</Text>
                </Animated.View>
              ) : (
                <Text style={[styles.saveText, { color: colors.textMuted }]}>
                  {wordCount} words
                </Text>
              )}
            </View>
            <Pressable onPress={save} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Save</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.flex} keyboardShouldPersistTaps="handled">
            <TextInput
              style={[styles.titleInput, { color: colors.text }]}
              placeholder="Entry title..."
              placeholderTextColor={colors.textMuted}
              value={title}
              onChangeText={setTitle}
              autoFocus
            />

            <Text style={[styles.label, { color: colors.textMuted }]}>Mood</Text>
            <MoodSelector value={mood} onChange={setMood} />

            <VoiceInput onTranscript={(text) => setContent((prev) => (prev ? `${prev} ${text}` : text))} />

            <TextInput
              style={[styles.contentInput, { color: colors.text }]}
              placeholder="Pour your thoughts here..."
              placeholderTextColor={colors.textMuted}
              value={content}
              onChangeText={handleContentChange}
              multiline
              textAlignVertical="top"
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },
  backBtn: { padding: spacing.sm },
  saveIndicator: { flex: 1, alignItems: 'center' },
  saveText: { fontFamily: fontFamily.medium, fontSize: fontSize.sm },
  savedRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  savedText: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: '#22C55E' },
  saveBtn: {
    backgroundColor: '#8B5CF6',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  saveBtnText: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: '#FFFFFF' },
  titleInput: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    paddingHorizontal: spacing.base,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  contentInput: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.lg,
    lineHeight: 28,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    minHeight: 300,
  },
});
