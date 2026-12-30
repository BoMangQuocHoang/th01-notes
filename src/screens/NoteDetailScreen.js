import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function NoteDetailScreen({ note, onBack, onEdit, onDelete }) {
  if (!note) {
    return (
      <View style={styles.container}>
        <Text style={styles.missing}>Không tìm thấy ghi chú.</Text>
        <Pressable style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>Quay lại danh sách</Text>
        </Pressable>
      </View>
    );
  }

  const confirmDelete = () => {
    Alert.alert('Xóa ghi chú', 'Bạn có chắc muốn xóa ghi chú này?', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => onDelete(note.id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>← Danh sách</Text>
        </Pressable>
        <View style={styles.actions}>
          <Pressable style={styles.editBtn} onPress={() => onEdit(note)}>
            <Text style={styles.editBtnText}>Sửa</Text>
          </Pressable>
          <Pressable style={styles.deleteBtn} onPress={confirmDelete}>
            <Text style={styles.deleteBtnText}>Xóa</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.title}>{note.title}</Text>
        {note.updatedAt ? <Text style={styles.meta}>Cập nhật: {note.updatedAt}</Text> : null}
        <Text style={styles.content}>{note.content}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  actions: { flexDirection: 'row', gap: 8 },
  backBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
  },
  backBtnText: { fontSize: 14, fontWeight: '600', color: '#111827' },
  editBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#2563eb',
  },
  editBtnText: { fontSize: 14, fontWeight: '600', color: '#ffffff' },
  deleteBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#dc2626',
  },
  deleteBtnText: { fontSize: 14, fontWeight: '600', color: '#ffffff' },
  body: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  bodyContent: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', color: '#111827', marginBottom: 6 },
  meta: { fontSize: 12, color: '#6b7280', marginBottom: 14 },
  content: { fontSize: 15, color: '#374151', lineHeight: 23 },
  missing: { fontSize: 16, color: '#6b7280', marginBottom: 12 },
});
