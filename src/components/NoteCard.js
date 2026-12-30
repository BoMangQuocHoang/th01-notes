import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <Pressable
      onPress={() => onPress(note.id)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Text style={styles.title} numberOfLines={1}>
        {note.title}
      </Text>
      <Text style={styles.preview} numberOfLines={2}>
        {note.content}
      </Text>
      {note.updatedAt ? <Text style={styles.meta}>{note.updatedAt}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardPressed: {
    opacity: 0.75,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  preview: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
  meta: {
    marginTop: 8,
    fontSize: 12,
    color: '#9ca3af',
  },
});
