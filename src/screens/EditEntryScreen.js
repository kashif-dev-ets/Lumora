import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft } from 'lucide-react-native';
import GradientBackground from '../components/ui/GradientBackground';
import MoodSelector from '../components/ui/MoodSelector';
import { getDiary, updateDiary } from '../services/database';
import { useApp } from '../context/AppContext';
import { countWords } from '../utils/date';
import { getThemeColors, fontFamily, fontSize, spacing, radius } from '../theme';

export default function EditEntryScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { refresh, isDarkMode } = useApp();
  const colors = getThemeColors(isDarkMode);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('neutral');

  useEffect(() => {
    getDiary(route.params.id).then((data) => {
      if (data[0]) {
        setTitle(data[0].title || '');
        setContent(data[0].content || '');
        setMood(data[0].mood || 'neutral');
      }
    });
  }, [route.params.id]);

  const save = async () => {
    await updateDiary(route.params.id, title, content, mood);
    refresh();
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container} edges={['top']}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.topBar}>
            <Pressable onPress={() => navigation.goBack()}>
              <ArrowLeft size={22} color={colors.text} />
            </Pressable>
            <Text style={[styles.wordCount, { color: colors.textMuted }]}>
              {countWords(content)} words
            </Text>
            <Pressable onPress={save} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Save</Text>
            </Pressable>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled">
            <TextInput
              style={[styles.titleInput, { color: colors.text }]}
              value={title}
              onChangeText={setTitle}
              placeholder="Title"
              placeholderTextColor={colors.textMuted}
            />
            <MoodSelector value={mood} onChange={setMood} />
            <TextInput
              style={[styles.contentInput, { color: colors.text }]}
              value={content}
              onChangeText={setContent}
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
  wordCount: { fontFamily: fontFamily.medium, fontSize: fontSize.sm },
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
    padding: spacing.base,
  },
  contentInput: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.lg,
    lineHeight: 28,
    padding: spacing.base,
    minHeight: 300,
  },
});
