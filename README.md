# Teemo Admin Dashboard 🎯

Dashboard Administrasi khusus untuk platform **Teemo** (portal event terkurasi dan kolaborasi tim). Dibuat menggunakan **React + Vite + Vanilla CSS Premium** dengan estetika visual modern (*Cyber Neon Slate*) dan panel glassmorphism yang interaktif.

---

## 🚀 Fitur Utama Dashboard

1. **Ringkasan (Dashboard Overview)**:
   - Tampilan widget statistik pengguna, kompetisi aktif, room kolaborasi, dan post feed.
   - Grafik interaktif untuk distribusi kategori kompetisi terkurasi.
   - Log audit aktivitas sistem secara real-time.
2. **Kelola Pengguna (User Management)**:
   - Daftar seluruh pengguna yang terdaftar beserta informasi lengkap.
   - Fitur pencarian instan (nama/skill) dan penyaringan filter berdasarkan role.
   - Hak istimewa untuk mempromosikan/menurunkan jabatan admin serta membekukan (suspend) user.
3. **Kurasi Lomba (Event Management)**:
   - Grid kompetisi aktif dengan meta deadline, hadiah (prize pool), dan penyelenggara.
   - Wizard penambahan kompetisi baru secara dinamis (termasuk persyaratan & aturan per-baris).
   - Fitur pembaruan (edit) dan penghapusan (delete) kompetisi terintegrasi.
4. **Kolaborasi Rooms (Team Monitoring)**:
   - Pemantauan room diskusi aktif bentukan pengguna.
   - Informasi detail ketua, daftar anggota beserta keahlian masing-masing.
   - Tindakan pembubaran room apabila terdeteksi melanggar pedoman komunitas.
5. **Moderasi Feed (Feed Moderation)**:
   - Tampilan feed real-time media sosial internal Teemo.
   - Deteksi otomatis berbasis AI untuk konten berbahaya (seperti spam/judi) dengan highlight teks berwarna merah.
   - Opsi penghapusan cepat postingan spam demi kesehatan komunitas.

---

## 🔑 Kredensial Demo Admin

Untuk masuk ke dalam sistem dashboard admin, gunakan kredensial berikut pada halaman login:

- **Email**: `admin@teemo.com`
- **Password**: `admin123`

---

## 🛠️ Langkah-Langkah Menjalankan Aplikasi

Pastikan Anda memiliki **Node.js** terinstal di komputer Anda. Jalankan perintah berikut dari folder `Admin`:

### 1. Instalasi Dependensi
```bash
# Pastikan Anda berada di direktori Admin
cd Admin

# Install library pendukung (React, Lucide icons, Vite)
npm install
```

### 2. Jalankan Server Dev
```bash
# Mulai server lokal Vite
npm run dev
```

Setelah server berjalan, buka browser Anda di alamat:
👉 **[http://localhost:5174](http://localhost:5174)**

---

## 🎨 Detail Desain Estetika (Vanilla CSS Premium)

Dashboard ini sepenuhnya dibangun di atas **Vanilla CSS (tanpa Tailwind)** untuk menjamin fleksibilitas performa tinggi dan keunikan desain:
- **Neon Accent Glow**: Efek pendaran neon violet (`#8b5cf6`), pink (`#ec4899`), dan cyan (`#06b6d4`).
- **Glassmorphism Panels**: Panel kontainer menggunakan `backdrop-filter: blur(12px)` untuk sensasi transparansi futuristik.
- **Dynamic Clock ticking**: Jam digital real-time terpasang di bar atas.
- **Pulsing Badge & Alert System**: Elemen interaktif yang responsif terhadap pergerakan mouse pengguna.
