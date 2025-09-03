import './components/AppHeader.js';
import './components/NoteItem.js';
import './components/NoteForm.js';
import './components/FilterBar.js';
import { notesData as dummyNotes } from './notes.js';
import { saveNotes, loadNotes } from './storage/localStorageHelper.js';

const notesListElement = document.querySelector('#notesList');
const formElement = document.querySelector('note-form');
const filterElement = document.querySelector('filter-bar');

let notesData = loadNotes() || dummyNotes;
let currentFilter = 'all';

function renderNotes(data) {
  notesListElement.innerHTML = '';

  const filtered = data.filter(note => {
    if (currentFilter === 'active') return !note.archived;
    if (currentFilter === 'archived') return note.archived;
    return true;
  });

  filtered.forEach(note => {
    const noteItem = document.createElement('note-item');
    noteItem.setAttribute('id', note.id);
    noteItem.setAttribute('title', note.title);
    noteItem.setAttribute('body', note.body);
    noteItem.setAttribute('createdat', note.createdAt);
    noteItem.setAttribute('archived', note.archived);

    noteItem.addEventListener('note-delete', (e) => {
      const id = e.detail.id;
      const index = notesData.findIndex(n => n.id === id);
      if (index > -1) {
        notesData.splice(index, 1);
        saveNotes(notesData);
        renderNotes(notesData);
      }
    });

    noteItem.addEventListener('note-archive', (e) => {
      const id = e.detail.id;
      const note = notesData.find(n => n.id === id);
      if (note) {
        note.archived = !note.archived;
        saveNotes(notesData);
        renderNotes(notesData);
      }
    });

    notesListElement.appendChild(noteItem);
  });
}

formElement.addEventListener('note-submit', (event) => {
  const { title, body } = event.detail;
  const newNote = {
    id: `notes-${Date.now()}`,
    title,
    body,
    createdAt: new Date().toISOString(),
    archived: false,
  };
  notesData.unshift(newNote);
  saveNotes(notesData);
  renderNotes(notesData);
});

filterElement.addEventListener('filter-changed', (e) => {
  currentFilter = e.detail.filter;
  renderNotes(notesData);
});

renderNotes(notesData);
