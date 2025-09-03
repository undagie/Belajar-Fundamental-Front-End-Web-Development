# Aplikasi Catatan (Notes App)

Sebuah aplikasi web sederhana untuk mencatat, dibangun dengan teknologi web modern tanpa menggunakan framework JavaScript. Proyek ini merupakan submission untuk kelas "Belajar Fundamental Front-End Web Development" di Dicoding.

## Tampilan Aplikasi

<!-- Anda bisa menambahkan screenshot aplikasi di sini -->
<!-- ![Screenshot Aplikasi Catatan](./screenshot.png) -->

## Fitur

- **Buat Catatan**: Menambahkan catatan baru dengan judul dan isi.
- **Lihat Catatan**: Menampilkan semua catatan, catatan aktif, atau yang diarsipkan.
- **Arsipkan Catatan**: Memindahkan catatan ke arsip atau mengembalikannya.
- **Hapus Catatan**: Menghapus catatan dengan konfirmasi.
- **Mode Gelap**: Tampilan tema gelap dan terang yang nyaman di mata.
- **Desain Responsif**: Tampilan yang menyesuaikan dengan berbagai ukuran layar.
- **Notifikasi Interaktif**: Menggunakan notifikasi yang modern untuk feedback kepada pengguna.
- **Indikator Loading**: Memberikan feedback visual saat aplikasi sedang memuat data.

## Teknologi yang Digunakan

- **HTML5**
- **CSS3**: Termasuk layouting dengan Grid dan animasi sederhana.
- **JavaScript (ES6+)**: Tanpa framework, menggunakan konsep Web Components untuk UI yang modular.
- **Webpack**: Digunakan sebagai module bundler untuk development dan production build.
- **Babel**: (Secara implisit digunakan oleh webpack) untuk kompatibilitas browser.
- **SweetAlert2**: Untuk notifikasi dan dialog konfirmasi yang lebih baik.
- **Prettier**: Untuk menjaga konsistensi format kode.

## Panduan Instalasi & Penggunaan

Berikut adalah cara untuk menjalankan proyek ini di lingkungan lokal Anda.

### Prasyarat

Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) (yang akan menyertakan npm) di sistem Anda.

### Instalasi

1.  Clone repositori ini ke mesin lokal Anda:
    ```sh
    git clone https://github.com/undagie/dicoding-belajar-fundamental-front-end.git
    ```
2.  Masuk ke direktori proyek:
    ```sh
    cd notes-app-2
    ```
3.  Instal semua dependency yang dibutuhkan:
    ```sh
    npm install
    ```

### Menjalankan Aplikasi

- **Mode Development**:
  Untuk menjalankan aplikasi dengan server lokal dan fitur hot-reload, gunakan perintah:
  ```sh
  npm run start-dev
  ```
  Aplikasi akan tersedia di `http://localhost:9000`.

- **Mode Production**:
  Untuk membuat build aplikasi yang siap untuk di-deploy, gunakan perintah:
  ```sh
  npm run build
  ```
  File hasil build akan tersedia di dalam direktori `dist/`.

## Skrip yang Tersedia

- `npm run start-dev`: Menjalankan aplikasi dalam mode development.
- `npm run build`: Membuat build aplikasi untuk production.
- `npm run format`: Merapikan semua file kode menggunakan Prettier.
- `npm run lint`: Memeriksa apakah format kode sudah sesuai dengan aturan Prettier.

## API Backend

Aplikasi ini menggunakan API publik yang disediakan oleh Dicoding untuk menyimpan dan mengelola data catatan.

- **Endpoint**: `https://notes-api.dicoding.dev/v2`

## Penulis

- **Nama**: Muhammad Edya Rosadi