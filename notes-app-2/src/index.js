
import './styles.css';
import './components/AppHeader.js';
import './components/NoteItem.js';
import './components/NoteForm.js';
import './components/FilterBar.js';
import './components/loading-indicator.js';
import * as api from './api.js';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

const pageLoader = document.querySelector('#pageLoader');
const appContainer = document.querySelector('#appContainer');
const notesListElement = document.querySelector('#notesList');
const formElement = document.querySelector('note-form');
const filterElement = document.querySelector('filter-bar');
const loadingIndicator = document.querySelector('#loadingIndicator');

let allNotes = [];
let currentFilter = 'all'; // Default to all notes

const showLoading = (isLoading) => {
  // This controls the small loader in the notes list section
  loadingIndicator.hidden = !isLoading;
};

const renderNotes = () => {
  notesListElement.innerHTML = '';

  const filtered = allNotes.filter((note) => {
    if (currentFilter === 'active') return !note.archived;
    if (currentFilter === 'archived') return note.archived;
    return true; // 'all' filter
  });

  if (filtered.length === 0) {
    let message = 'Tidak ada catatan untuk ditampilkan.';
    if (currentFilter === 'active') {
      message = 'Tidak ada catatan aktif. Buat satu yuk!';
    } else if (currentFilter === 'archived') {
      message = 'Tidak ada catatan yang diarsipkan.';
    } else if (currentFilter === 'all') {
      message = 'Anda belum memiliki catatan. Mulai buat satu!';
    }
    notesListElement.innerHTML = `<p class="empty-message">${message}</p>`;
    return;
  }

  filtered.forEach((note) => {
    const noteItem = document.createElement('note-item');
    noteItem.setAttribute('id', note.id);
    noteItem.setAttribute('title', note.title);
    noteItem.setAttribute('body', note.body);
    noteItem.setAttribute('createdat', note.createdAt);
    noteItem.setAttribute('archived', note.archived.toString());

    noteItem.addEventListener('note-delete', (e) => {
      const id = e.detail.id;
      Swal.fire({
        title: 'Apakah Anda yakin?',
        text: 'Anda tidak akan dapat mengembalikan ini!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Ya, hapus!',
        cancelButtonText: 'Batal',
      }).then(async (result) => {
        if (result.isConfirmed) {
          showLoading(true);
          try {
            await api.deleteNote(id);
            await loadNotes();
            Swal.fire('Terhapus!', 'Catatan Anda telah dihapus.', 'success');
          } catch (error) {
            Swal.fire('Error!', `Gagal menghapus catatan: ${error.message}`, 'error');
          } finally {
            showLoading(false);
          }
        }
      });
    });

    noteItem.addEventListener('note-archive', async (e) => {
      const id = e.detail.id;
      const note = allNotes.find((n) => n.id === id);
      showLoading(true);
      try {
        if (note.archived) {
          await api.unarchiveNote(id);
        } else {
          await api.archiveNote(id);
        }
        await loadNotes(); // Silently reload
      } catch (error) {
        Swal.fire(
          'Error!',
          `Gagal mengubah status arsip: ${error.message}`,
          'error',
        );
      } finally {
        showLoading(false);
      }
    });

    notesListElement.appendChild(noteItem);
  });
};

const loadNotes = async () => {
  showLoading(true);
  notesListElement.innerHTML = ''; // Clear previous notes before loading
  try {
    let notes = [];
    if (currentFilter === 'all') {
      const [activeNotes, archivedNotes] = await Promise.all([
        api.getNotes(),
        api.getArchivedNotes(),
      ]);
      notes = [...activeNotes.data, ...archivedNotes.data];
    } else if (currentFilter === 'archived') {
      const response = await api.getArchivedNotes();
      notes = response.data;
    } else {
      const response = await api.getNotes();
      notes = response.data;
    }
    allNotes = notes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    renderNotes();
  } catch (error) {
    Swal.fire('Error!', `Gagal memuat catatan: ${error.message}`, 'error');
    notesListElement.innerHTML =
      '<p class="empty-message">Gagal memuat catatan. Silakan coba lagi nanti.</p>';
  } finally {
    showLoading(false);
  }
};

formElement.addEventListener('note-submit', async (event) => {
  const { title, body } = event.detail;
  showLoading(true);
  try {
    await api.createNote(title, body);
    currentFilter = 'active';
    await loadNotes();
    Swal.fire('Sukses!', 'Catatan baru Anda telah dibuat.', 'success');
  } catch (error) {
    Swal.fire('Error!', `Gagal membuat catatan: ${error.message}`, 'error');
  } finally {
    showLoading(false);
  }
});

filterElement.addEventListener('filter-changed', (e) => {
  currentFilter = e.detail.filter;
  loadNotes();
});

const initApp = async () => {
  try {
    await loadNotes();
  } finally {
    // Hide the full page loader and show the app content
    pageLoader.style.opacity = '0';
    setTimeout(() => {
      pageLoader.style.display = 'none';
    }, 300); // Match timeout with CSS transition duration
    appContainer.classList.remove('hidden');
  }
};

// Initial load
initApp();
