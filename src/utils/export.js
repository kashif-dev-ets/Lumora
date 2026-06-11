import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { getAllDiariesUnfiltered } from '../services/database';

export const exportJournalData = async () => {
  const entries = await getAllDiariesUnfiltered();
  const json = JSON.stringify(entries, null, 2);
  const path = `${FileSystem.cacheDirectory}lumora-export.json`;
  await FileSystem.writeAsStringAsync(path, json);
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(path);
  }
  return path;
};
