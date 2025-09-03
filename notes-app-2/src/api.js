const BASE_URL = 'https://notes-api.dicoding.dev/v2';

const apiFetch = async (url, options = {}) => {
  // This is a placeholder for any auth logic you might need later.
  // For now, it just makes a normal fetch request.
  const response = await fetch(url, options);

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Something went wrong');
  }

  return response.json();
};

export const getNotes = () => apiFetch(`${BASE_URL}/notes`);

export const getArchivedNotes = () =>
  apiFetch(`${BASE_URL}/notes/archived`);

export const createNote = (title, body) =>
  apiFetch(`${BASE_URL}/notes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, body }),
  });

export const deleteNote = (note_id) =>
  apiFetch(`${BASE_URL}/notes/${note_id}`, {
    method: 'DELETE',
  });

export const archiveNote = (note_id) =>
  apiFetch(`${BASE_URL}/notes/${note_id}/archive`, {
    method: 'POST',
  });

export const unarchiveNote = (note_id) =>
  apiFetch(`${BASE_URL}/notes/${note_id}/unarchive`, {
    method: 'POST',
  });
