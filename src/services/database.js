import * as SQLite from 'expo-sqlite/legacy';

const db = SQLite.openDatabase('feelio.db');

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        sql,
        params,
        (_, results) => resolve(results),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });

export const initializeDatabase = () =>
  new Promise((resolve) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS diary (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            content TEXT,
            mood TEXT DEFAULT 'neutral',
            year INTEGER,
            month INTEGER,
            day INTEGER,
            hour INTEGER,
            minute INTEGER,
            monthname TEXT,
            timestamp TEXT
          );`
        );
        tx.executeSql('ALTER TABLE diary ADD COLUMN mood TEXT DEFAULT "neutral"', [], () => {}, () => true);
      },
      () => resolve(),
      () => resolve()
    );
  });

export const insertDiary = (title, content, mood, year, month, day, hour, minute, monthname, timestamp) =>
  runQuery(
    'INSERT INTO diary (title, content, mood, year, month, day, hour, minute, monthname, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [title, content, mood || 'neutral', year, month, day, hour, minute, monthname, timestamp]
  );

export const updateDiary = (id, title, content, mood) =>
  runQuery('UPDATE diary SET title=?, content=?, mood=? WHERE id=?', [
    title,
    content,
    mood || 'neutral',
    id,
  ]);

export const getAllDiaries = (year, month) =>
  new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM diary WHERE year=? AND monthname=? ORDER BY id DESC',
        [year, month],
        (_, results) => {
          const diaries = [];
          for (let i = 0; i < results.rows.length; i++) {
            diaries.push(results.rows.item(i));
          }
          resolve(diaries);
        },
        (_, error) => reject(error)
      );
    });
  });

export const getAllDiariesUnfiltered = () =>
  new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM diary ORDER BY timestamp DESC',
        [],
        (_, results) => {
          const diaries = [];
          for (let i = 0; i < results.rows.length; i++) {
            diaries.push(results.rows.item(i));
          }
          resolve(diaries);
        },
        (_, error) => reject(error)
      );
    });
  });

export const getDiary = (id) =>
  new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM diary WHERE id=?',
        [id],
        (_, results) => {
          const diaries = [];
          for (let i = 0; i < results.rows.length; i++) {
            diaries.push(results.rows.item(i));
          }
          resolve(diaries);
        },
        (_, error) => reject(error)
      );
    });
  });

export const deleteDiaryById = (id) => runQuery('DELETE FROM diary WHERE id = ?', [id]);

export const clearTable = (tableName) => runQuery(`DELETE FROM ${tableName}`, []);
