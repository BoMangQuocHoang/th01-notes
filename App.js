import React, { useState } from 'react';
import { Platform, StatusBar as RNStatusBar, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';
import { removeNote, upsertNote } from './src/notesLogic';

const INITIAL_NOTES = [
  {
    id: '1',
    title: 'Ôn tập React Native cơ bản',
    content: 'Xem lại View, Text, TextInput, Pressable, FlatList và cách truyền props giữa các component.',
    updatedAt: 'Mẫu ban đầu',
  },
  {
    id: '2',
    title: 'Kế hoạch thực hành TH01',
    content: 'Tổ chức 3 màn hình: danh sách ghi chú, xem chi tiết và biểu mẫu thêm/sửa ghi chú.',
    updatedAt: 'Mẫu ban đầu',
  },
];

export default function App() {
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [screen, setScreen] = useState('list');
  const [selectedId, setSelectedId] = useState(null);
  const [editingNote, setEditingNote] = useState(null);

  const selectedNote = notes.find((n) => n.id === selectedId) || null;

  const openDetail = (id) => {
    setSelectedId(id);
    setScreen('detail');
  };

  const openCreate = () => {
    setEditingNote(null);
    setScreen('form');
  };

  const openEdit = (note) => {
    setEditingNote(note);
    setScreen('form');
  };

  const handleSave = (payload) => {
    const updated = upsertNote(notes, payload);
    setNotes(updated);
    if (payload.id) {
      setSelectedId(payload.id);
      setScreen('detail');
    } else {
      setScreen('list');
    }
    setEditingNote(null);
  };

  const handleDelete = (id) => {
    setNotes((prev) => removeNote(prev, id));
    setSelectedId(null);
    setScreen('list');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      {screen === 'list' && (
        <NotesListScreen
          notes={notes}
          onSelectNote={openDetail}
          onCreateNote={openCreate}
        />
      )}
      {screen === 'detail' && (
        <NoteDetailScreen
          note={selectedNote}
          onBack={() => setScreen('list')}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}
      {screen === 'form' && (
        <NoteFormScreen
          initialNote={editingNote}
          onSave={handleSave}
          onCancel={() => setScreen(editingNote ? 'detail' : 'list')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    paddingTop: Platform.OS === 'android' ? (RNStatusBar.currentHeight || 24) + 12 : 56,
  },
});
