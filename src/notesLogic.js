export function validateNote(title, content) {
  const cleanTitle = (title || '').trim();
  const cleanContent = (content || '').trim();
  if (!cleanTitle) return { ok: false, error: 'Vui lòng nhập tiêu đề ghi chú.' };
  if (!cleanContent) return { ok: false, error: 'Vui lòng nhập nội dung ghi chú.' };
  return { ok: true, title: cleanTitle, content: cleanContent };
}

export function upsertNote(notes, { id, title, content }, now = new Date().toLocaleString('vi-VN')) {
  if (id) {
    return notes.map((n) => (n.id === id ? { ...n, title, content, updatedAt: now } : n));
  }
  const newNote = { id: String(Date.now()), title, content, updatedAt: now };
  return [newNote, ...notes];
}

export function removeNote(notes, id) {
  return notes.filter((n) => n.id !== id);
}
