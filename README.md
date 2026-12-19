
# Tugas Akhir Semester 3
## Aplikasi Pengelolaan Data Mahasiswa

Repository tugas akhir praktikum Pemrograman Web untuk mengembangkan aplikasi pengelolaan data mahasiswa.

---

## Progress 1 – Persiapan dan Struktur Proyek

Tahap awal pengerjaan proyek yang berfokus pada persiapan kebutuhan dan konfigurasi sebelum pengembangan aplikasi.

### Tujuan
Menyiapkan struktur awal proyek, konfigurasi, serta repository GitHub sebagai tempat penyimpanan perkembangan aplikasi.

### Teknologi yang Digunakan
- **Code Editor:** Visual Studio Code
- **Runtime:** Node.js
- **Package Manager:** NPM
- **Backend Platform:** Cloudflare Workers
- **Database:** Cloudflare D1
- **Version Control:** Git dan GitHub

### Persiapan File Konfigurasi
- `package.json` – Mengatur informasi dan kebutuhan proyek.
- `package-lock.json` – Mengunci versi dependensi proyek.
- `wrangler.jsonc` – Mengatur konfigurasi Cloudflare Workers dan D1.
- `.gitignore` – Mengabaikan file yang tidak perlu diunggah ke GitHub.

### Hasil Pengerjaan
- Membuat repository GitHub.
- Menyiapkan file konfigurasi proyek.
- Menghubungkan proyek lokal dengan GitHub.
- Berhasil melakukan commit dan push Progress 1.

### Kesimpulan
Persiapan awal dan konfigurasi proyek berhasil diselesaikan. Selanjutnya, pengerjaan dilanjutkan ke **Progress 2 – Tampilan dan Fitur Aplikasi**.

---

## Progress 2 – Pengembangan Frontend Vue.js

Tahap pengembangan antarmuka aplikasi menggunakan Vue.js dan Vite.

### Tujuan
Mengembangkan tampilan aplikasi pengelolaan data mahasiswa agar dapat digunakan oleh dua jenis pengguna, yaitu Mahasiswa dan Dosen.

### Teknologi yang Digunakan
- Vue.js: Framework frontend.
- Vite: Development server dan build frontend.
- Visual Studio Code: Code editor.
- GitHub: Penyimpanan dan pengelolaan versi proyek.

### Fitur yang Dikembangkan
- Halaman login dengan pilihan role Mahasiswa dan Dosen.
- Dashboard Mahasiswa dengan formulir data pribadi dan akademik.
- Dashboard Dosen untuk melihat daftar mahasiswa.
- Pencarian mahasiswa berdasarkan nama dan NIM.
- Fitur edit dan hapus data mahasiswa.

### Pengujian
Frontend berhasil dijalankan menggunakan Vite dan proses build berhasil tanpa error.

### Hasil
Pengembangan frontend Vue.js berhasil diselesaikan dan diunggah ke GitHub sebagai Progress 2.

---

## Progress 3 – Pengembangan Backend Hono, Cloudflare Workers, dan D1 Database

Pada Progress 3, dilakukan pengembangan backend untuk mendukung proses pengelolaan data mahasiswa menggunakan Hono, Cloudflare Workers, dan database D1.

### Tujuan
Mengembangkan backend dan menghubungkannya dengan frontend Vue.js agar data mahasiswa dapat dikelola melalui database.

### Teknologi yang Digunakan
- Hono
- Cloudflare Workers
- Cloudflare D1 Database
- JavaScript
- Wrangler

### Fitur yang Dikembangkan
- API untuk menampilkan data mahasiswa.
- API untuk menambahkan data mahasiswa.
- API untuk mengedit data mahasiswa.
- API untuk menghapus data mahasiswa.
- Fitur pencarian berdasarkan nama dan NIM.
- Integrasi frontend Vue.js dengan backend Hono.

### Pengujian
Pengujian dilakukan secara lokal dengan menjalankan frontend dan backend secara bersamaan. Hasil pengujian menunjukkan bahwa fitur tambah, tampil, edit, hapus, dan pencarian data mahasiswa berhasil dijalankan.

### Hasil
Backend Hono berhasil terhubung dengan database D1 lokal dan frontend Vue.js. Seluruh fitur utama pengelolaan data mahasiswa berhasil diuji. Selanjutnya, proyek akan dilanjutkan ke tahap integrasi dan deployment ke Cloudflare.
