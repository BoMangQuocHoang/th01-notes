import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import NoteCard from '../components/NoteCard';

export default function NotesListScreen({ notes, onSelectNote, onCreateNote }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Ghi chú của tôi</Text>
          <Text style={styles.subtitle}>{notes.length} ghi chú</Text>
        </View>
        <Pressable style={styles.addBtn} onPress={onCreateNote}>
          <Text style={styles.addBtnText}>+ Thêm mới</Text>
        </Pressable>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard note={item} onPress={onSelectNote} />}
        contentContainerStyle={notes.length === 0 ? styles.emptyList : styles.list}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Chưa có ghi chú nào</Text>
            <Text style={styles.emptyText}>Nhấn "+ Thêm mới" để tạo ghi chú đầu tiên.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  heading: { fontSize: 22, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  addBtn: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  addBtnText: { color: '#ffffff', fontWeight: '600', fontSize: 14 },
  list: { paddingBottom: 24 },
  emptyList: { flexGrow: 1, justifyContent: 'center' },
  emptyBox: { alignItems: 'center', padding: 24 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 6 },
  emptyText: { fontSize: 14, color: '#6b7280', textAlign: 'center' },
});
