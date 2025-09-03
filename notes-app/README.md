# Aplikasi Catatan

Sebuah aplikasi catatan berbasis web sederhana untuk membuat, mengelola, dan memfilter catatan. Aplikasi ini dibangun menggunakan JavaScript, HTML, dan CSS murni, serta memanfaatkan `localStorage` untuk penyimpanan data.

## Fitur

*   **Tambah Catatan Baru**: Buat dan simpan catatan baru dengan mudah.
*   **Tampilkan Catatan yang Ada**: Lihat semua catatan yang telah Anda simpan.
*   **Filter Catatan**: Filter catatan berdasarkan kriteria tertentu (misalnya, cari berdasarkan judul).
*   **Penyimpanan Catatan**: Semua catatan secara otomatis disimpan di penyimpanan lokal browser Anda, sehingga tetap ada bahkan setelah Anda menutup browser.

## Cara Menjalankan

Untuk menjalankan aplikasi ini di mesin lokal Anda, ikuti langkah-langkah sederhana berikut:

1.  **Kloning repositori**:
    ```bash
    git clone https://github.com/undagie/dicoding-belajar-fundamental-front-end.git
    ```

2.  **Navigasi ke direktori proyek**:
    ```bash
    cd notes-app
    ```

3.  **Buka `index.html`**:
    Cukup buka file `index.html` di browser web pilihan Anda. Anda dapat melakukannya dengan mengklik dua kali file tersebut atau dengan menyeretnya ke jendela browser yang terbuka.

## Struktur Proyek

Proyek ini diatur ke dalam direktori dan file berikut:

```
.
├── index.html            # File HTML utama, titik masuk aplikasi.
├── index.js              # File JavaScript utama, mengelola logika aplikasi.
├── notes.js              # Logika inti untuk mengelola catatan (tambah, hapus, perbarui).
├── styles.css            # Berisi semua gaya CSS untuk aplikasi.
├── components/           # Komponen UI yang dapat digunakan kembali.
│   ├── AppHeader.js      # JavaScript untuk komponen header aplikasi.
│   ├── FilterBar.js      # JavaScript untuk komponen pemfilteran catatan.
│   ├── NoteForm.js       # JavaScript untuk formulir yang digunakan untuk membuat atau mengedit catatan.
│   └── NoteItem.js       # JavaScript untuk menampilkan item catatan individual.
└── storage/              # Utilitas penyimpanan data.
    └── localStorageHelper.js # Fungsi pembantu untuk berinteraksi dengan localStorage.
```

## Teknologi yang Digunakan

*   **HTML5**: Untuk menyusun konten web.
*   **CSS3**: Untuk menata gaya aplikasi dan membuatnya menarik secara visual.
*   **JavaScript (ES6+)**: Untuk mengimplementasikan logika dan fungsionalitas interaktif aplikasi.