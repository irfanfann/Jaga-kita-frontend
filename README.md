# JagaKita (Frontend)

React + Vite + Tailwind CSS. Satu kode untuk mobile (bottom nav) dan desktop (sidebar).

## Cara menjalankan

1. Pasang Node.js 20 atau lebih baru.
2. Buka terminal di folder ini, lalu jalankan:

```
npm install
npm run dev
```

3. Buka alamat yang muncul (biasanya http://localhost:5173). Kecilkan jendela browser untuk melihat tampilan mobile.

## Struktur folder

```
src/
  index.css            warna, font, radius dari Figma (token desain)
  data.js              data contoh (ganti dengan data dari backend)
  App.jsx              daftar rute / layar
  components/
    Layout.jsx         sidebar (desktop) + bottom nav (mobile)
    AuthLayout.jsx     kerangka layar alur masuk
    ui.jsx             Card, Button, Field, Chip, Baris, JudulHalaman, BannerHijau
  pages/
    Beranda.jsx  Profil.jsx  EditProfil.jsx
    Anggota.jsx        TambahAnggota + DetailAnggota
    Catatan.jsx        SemuaCatatan + Notifikasi
    Masuk.jsx          7 layar alur masuk
    Scan.jsx  Pindah.jsx  Edukasi.jsx  Riwayat.jsx  Air.jsx  Keuangan.jsx
    Placeholder.jsx    halaman untuk rute yang tidak dikenal
```

## Layar yang sudah jadi (semua rute sudah aktif)

Alur masuk (tanpa menu), mulai dari `/masuk`:
`/masuk` → `/verifikasi` → `/jumlah-anggota` → `/pilih-anggota` → `/data-anak` → `/data-ibu-hamil` → `/selesai` → `/`

Aplikasi utama (dengan sidebar / bottom nav):

| Rute | Layar |
| --- | --- |
| `/` | Beranda |
| `/scan`, `/scan/hasil` | Scan Piring, Hasil Scan |
| `/pindah` | Pindah Data |
| `/edukasi` | Edukasi Kesehatan (cari + filter kategori) |
| `/riwayat`, `/riwayat/catatan` | Riwayat Kesehatan (grafik), Semua Catatan |
| `/air-minum`, `/pengingat-minum` | Air Minum, Pengingat Minum |
| `/tabungan`, `/catat-keuangan` | Tabungan Keluarga, Catat Keuangan (hitung otomatis) |
| `/notifikasi` | Notifikasi |
| `/profil`, `/profil/edit` | Profil, Edit Profil |
| `/anggota/tambah`, `/anggota/:id` | Tambah Anggota, Detail Anggota |

## Cara menambah layar baru

1. Buat file di `src/pages/`, misalnya `AirMinum.jsx`. Pakai komponen dari `ui.jsx` supaya gayanya sama.
2. Daftarkan di `src/App.jsx`: `<Route path="air-minum" element={<AirMinum />} />`
3. Pola responsif: tulis gaya mobile dulu, lalu tambah `md:` untuk desktop.
   Contoh: `grid-cols-2 md:grid-cols-4`.

## Catatan

- Logo masih berupa teks. Ekspor logo dari Figma (SVG/PNG), taruh di `src/assets/`, lalu ganti di `Layout.jsx`.
- Foto makanan dan foto artikel masih berupa kotak berisi emoji. Ganti dengan `<img>` dari Figma.
- Scan Piring belum memakai kamera sungguhan (lihat `TODO` di `Scan.jsx`).
- Data (anggota, catatan, tabungan) masih contoh di `src/data.js` dan di dalam tiap halaman.
- Ikon di kotak warna masih emoji seperti di desain. Ikon menu navigasi sudah berupa SVG abu-abu.
- Tombol Simpan dan Keluar belum terhubung ke backend (lihat komentar `TODO`).
