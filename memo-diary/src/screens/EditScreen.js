import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, spacing } from '../theme';
import { formatDateTime } from '../utils/date';

// メモの作成・編集画面
export default function EditScreen({ note, onSave, onDelete, onCancel }) {
  const isNew = !note?.id;
  const [title, setTitle] = useState(note?.title ?? '');
  const [body, setBody] = useState(note?.body ?? '');

  // 保存処理。タイトルも本文も空なら保存しない
  const handleSave = () => {
    if (!title.trim() && !body.trim()) {
      onCancel();
      return;
    }
    onSave({ id: note?.id, title, body });
  };

  // 削除前に確認ダイアログを表示する
  const handleDelete = () => {
    Alert.alert('メモを削除', 'このメモを削除しますか？', [
      { text: 'キャンセル', style: 'cancel' },
      { text: '削除', style: 'destructive', onPress: () => onDelete(note.id) },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.toolbar}>
        <TouchableOpacity onPress={onCancel} hitSlop={12}>
          <Text style={styles.toolbarAction}>戻る</Text>
        </TouchableOpacity>
        <View style={styles.toolbarRight}>
          {!isNew && (
            <TouchableOpacity onPress={handleDelete} hitSlop={12}>
              <Text style={[styles.toolbarAction, styles.delete]}>削除</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={handleSave} hitSlop={12}>
            <Text style={[styles.toolbarAction, styles.save]}>保存</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          style={styles.titleInput}
          placeholder="タイトル"
          placeholderTextColor={colors.subText}
          value={title}
          onChangeText={setTitle}
        />
        {!isNew && (
          <Text style={styles.meta}>
            更新: {formatDateTime(note.updatedAt)}
          </Text>
        )}
        <TextInput
          style={styles.bodyInput}
          placeholder="今日のできごとを書いてみましょう…"
          placeholderTextColor={colors.subText}
          value={body}
          onChangeText={setBody}
          multiline
          textAlignVertical="top"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  toolbarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  toolbarAction: {
    fontSize: 16,
    color: colors.text,
  },
  save: {
    color: colors.primary,
    fontWeight: '700',
  },
  delete: {
    color: colors.danger,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  titleInput: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    paddingVertical: spacing.sm,
  },
  meta: {
    fontSize: 12,
    color: colors.subText,
    marginBottom: spacing.sm,
  },
  bodyInput: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    minHeight: 300,
  },
});
