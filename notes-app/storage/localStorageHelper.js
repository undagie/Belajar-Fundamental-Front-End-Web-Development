const STORAGE_KEY = 'notes-app-data';

export function saveNotes(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadNotes() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
}
