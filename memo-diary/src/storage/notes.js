import AsyncStorage from '@react-native-async-storage/async-storage';

// メモ一覧を保存するキー
const STORAGE_KEY = '@memo_diary/notes';

// 簡易的な一意IDを生成する
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// 保存済みのメモをすべて読み込む（更新日時の新しい順）
export async function loadNotes() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const notes = JSON.parse(raw);
    if (!Array.isArray(notes)) return [];
    return notes.sort((a, b) => b.updatedAt - a.updatedAt);
  } catch (e) {
    console.warn('メモの読み込みに失敗しました', e);
    return [];
  }
}

// メモ一覧をまとめて保存する
async function persist(notes) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

// 新規作成または更新を行い、更新後の一覧を返す
export async function saveNote(input) {
  const notes = await loadNotes();
  const now = Date.now();

  if (input.id) {
    // 既存メモの更新
    const next = notes.map((n) =>
      n.id === input.id
        ? { ...n, title: input.title, body: input.body, updatedAt: now }
        : n
    );
    await persist(next);
    return next.sort((a, b) => b.updatedAt - a.updatedAt);
  }

  // 新規メモの作成
  const newNote = {
    id: generateId(),
    title: input.title,
    body: input.body,
    createdAt: now,
    updatedAt: now,
  };
  const next = [newNote, ...notes];
  await persist(next);
  return next.sort((a, b) => b.updatedAt - a.updatedAt);
}

// 指定IDのメモを削除し、更新後の一覧を返す
export async function deleteNote(id) {
  const notes = await loadNotes();
  const next = notes.filter((n) => n.id !== id);
  await persist(next);
  return next;
}
