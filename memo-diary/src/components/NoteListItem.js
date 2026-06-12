import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, spacing } from '../theme';
import { formatDateTime } from '../utils/date';

// 一覧画面に表示する1件分のメモカード
export default function NoteListItem({ note, onPress }) {
  const title = note.title.trim() || '（無題）';
  const preview = note.body.trim().replace(/\s+/g, ' ');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      {preview.length > 0 && (
        <Text style={styles.preview} numberOfLines={2}>
          {preview}
        </Text>
      )}
      <View style={styles.footer}>
        <Text style={styles.date}>{formatDateTime(note.updatedAt)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  preview: {
    marginTop: spacing.xs,
    fontSize: 14,
    color: colors.subText,
    lineHeight: 20,
  },
  footer: {
    marginTop: spacing.sm,
  },
  date: {
    fontSize: 12,
    color: colors.subText,
  },
});
