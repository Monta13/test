import { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import NoteListItem from '../components/NoteListItem';
import { colors, spacing } from '../theme';

// メモ一覧画面。検索・新規作成・各メモへの遷移を担う
export default function ListScreen({ notes, onOpenNote, onCreate }) {
  const [query, setQuery] = useState('');

  // 検索キーワードでメモを絞り込む
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q)
    );
  }, [notes, query]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>メモ・日記</Text>
        <Text style={styles.count}>{notes.length}件</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="メモを検索"
        placeholderTextColor={colors.subText}
        value={query}
        onChangeText={setQuery}
        returnKeyType="search"
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <NoteListItem note={item} onPress={() => onOpenNote(item)} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>
              {query ? '一致するメモがありません' : 'まだメモがありません'}
            </Text>
            {!query && (
              <Text style={styles.emptyText}>
                右下の＋ボタンから書き始めましょう
              </Text>
            )}
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={onCreate}
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
  },
  count: {
    fontSize: 14,
    color: colors.subText,
  },
  search: {
    backgroundColor: colors.card,
    marginHorizontal: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 15,
    color: colors.text,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: 120,
  },
  empty: {
    alignItems: 'center',
    marginTop: spacing.xl * 2,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.subText,
  },
  emptyText: {
    marginTop: spacing.xs,
    fontSize: 14,
    color: colors.subText,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  fabText: {
    color: colors.white,
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '600',
  },
});
