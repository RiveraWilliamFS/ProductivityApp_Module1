import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';
let wasmInitPromise: Promise<void> | null = null;

async function ensureWasm() {
  if (Platform.OS !== 'web') return;
  if (!wasmInitPromise) {
    wasmInitPromise = import('expo-sqlite/wasm').then(({ openDatabaseAsync, SQLiteProvider, default: wasm }) => {
      
    });
  }
  await wasmInitPromise;
}

export type Priority = 'High' | 'Medium' | 'Low';

export type Task = {
  id?: number;
  title: string;
  description?: string;
  priority: Priority;
  completed: number; // 0 | 1
  category?: string;
  createdAt?: number;
};

let db: SQLite.SQLiteDatabase | null = null;

export async function openDb() {
  await ensureWasm();
  if (!db) {
    db = await SQLite.openDatabaseAsync('tasks.db');
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        priority TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        category TEXT,
        createdAt INTEGER NOT NULL
      );
    `);
  }
  return db!;
}

export async function createTask(task: Task) {
  const database = await openDb();
  const createdAt = Date.now();
  const res = await database.runAsync(
    'INSERT INTO tasks (title, description, priority, completed, category, createdAt) VALUES (?, ?, ?, ?, ?, ?);',
    [task.title, task.description ?? '', task.priority, task.completed ?? 0, task.category ?? '', createdAt]
  );
  return { ...task, id: res.lastInsertRowId, createdAt };
}

export async function readTasks(opts?: { showCompleted?: boolean; category?: string; search?: string; }) {
  const database = await openDb();
  const parts: string[] = [];
  const args: any[] = [];
  if (opts?.showCompleted === false) {
    parts.push('completed = 0');
  }
  if (opts?.category) {
    parts.push('category = ?'); args.push(opts.category);
  }
  if (opts?.search) {
    parts.push('(title LIKE ? OR description LIKE ?)'); args.push(`%${opts.search}%`, `%${opts.search}%`);
  }
  const where = parts.length ? `WHERE ${parts.join(' AND ')}` : '';
  return database.getAllAsync(`SELECT * FROM tasks ${where} ORDER BY completed ASC, createdAt DESC;`, args);
}

export async function updateTask(id: number, patch: Partial<Task>) {
  const database = await openDb();
  const fields: string[] = [];
  const args: any[] = [];
  for (const [k, v] of Object.entries(patch)) {
    fields.push(`${k} = ?`); args.push(v);
  }
  args.push(id);
  await database.runAsync(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?;`, args);
}

export async function deleteTask(id: number) {
  const database = await openDb();
  await database.runAsync('DELETE FROM tasks WHERE id = ?;', [id]);
}

export async function stats() {
  const database = await openDb();
  const total = (await database.getFirstAsync('SELECT COUNT(*) as c FROM tasks;'))?.c ?? 0;
  const completed = (await database.getFirstAsync('SELECT COUNT(*) as c FROM tasks WHERE completed = 1;'))?.c ?? 0;
  return { total, completed };
}
