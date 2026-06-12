import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import EditScreen from './src/screens/EditScreen';
import ListScreen from './src/screens/ListScreen';
import { deleteNote, loadNotes, saveNote } from './src/storage/notes';
import { colors } from './src/theme';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  // 表示中の画面。{ name: 'list' } または { name: 'edit', note }
  const [screen, setScreen] = useState({ name: 'list' });

  // 起動時に保存済みメモを読み込む
  useEffect(() => {
    (async () => {
      const stored = await loadNotes();
      setNotes(stored);
      setLoading(false);
    })();
  }, []);

  const handleSave = async (input) => {
    const next = await saveNote(input);
    setNotes(next);
    setScreen({ name: 'list' });
  };

  const handleDelete = async (id) => {
    const next = await deleteNote(id);
    setNotes(next);
    setScreen({ name: 'list' });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : screen.name === 'edit' ? (
        <EditScreen
          note={screen.note}
          onSave={handleSave}
          onDelete={handleDelete}
          onCancel={() => setScreen({ name: 'list' })}
        />
      ) : (
        <ListScreen
          notes={notes}
          onOpenNote={(note) => setScreen({ name: 'edit', note })}
          onCreate={() => setScreen({ name: 'edit', note: null })}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
