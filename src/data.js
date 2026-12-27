// Data contoh. Ganti dengan data dari backend kalau API-nya sudah siap.

export const fitur = [
  { nama: 'Scan Piring', ikon: '📷', warna: 'bg-pink', ke: '/scan' },
  { nama: 'Edukasi Kesehatan', ikon: '📚', warna: 'bg-hijau', ke: '/edukasi' },
  { nama: 'Riwayat Kesehatan', ikon: '📈', warna: 'bg-biru', ke: '/riwayat' },
  { nama: 'Pindah Data', ikon: '🏠', warna: 'bg-pink', ke: '/pindah' },
  { nama: 'Air Minum', ikon: '💧', warna: 'bg-biru', ke: '/air-minum' },
  { nama: 'Pengingat Minum', ikon: '⏰', warna: 'bg-hijau', ke: '/pengingat-minum' },
  { nama: 'Tabungan Keluarga', ikon: '💰', warna: 'bg-hijau', ke: '/tabungan' },
  { nama: 'Catat Keuangan', ikon: '🧾', warna: 'bg-pink', ke: '/catat-keuangan' },
]

export const anggota = [
  { id: 'ayah', nama: 'Ayah', peran: 'Kepala keluarga', ikon: '👨', warna: 'bg-biru', berat: '70 kg', tinggi: '170 cm' },
  { id: 'bunda', nama: 'Bunda', peran: 'Ibu', ikon: '👩', warna: 'bg-pink', berat: '55 kg', tinggi: '160 cm' },
  { id: 'akila', nama: 'Akila', peran: 'Anak · 8 tahun', ikon: '🧒', warna: 'bg-hijau', berat: '30 kg', tinggi: '120 cm' },
]

export const jadwal = [
  { judul: 'Timbang di Posyandu', ket: 'Contoh jadwal · 10 Jan 2027', warna: 'bg-hijau' },
  { judul: 'Periksa gigi', ket: 'Contoh jadwal · 24 Jan 2027', warna: 'bg-biru' },
]

export const catatan = [
  {
    bulan: 'Desember 2026',
    isi: [
      { judul: '14 Des 2026', ket: 'Berat 30 kg · Tinggi 120 cm', warna: 'bg-pink', label: 'Akila' },
      { judul: '7 Des 2026', ket: 'Scan Piring · 540 kkal', warna: 'bg-hijau', label: 'Akila' },
      { judul: '2 Des 2026', ket: 'Air minum 2.000 ml tercapai', warna: 'bg-biru', label: 'Akila' },
    ],
  },
  {
    bulan: 'November 2026',
    isi: [
      { judul: '14 Nov 2026', ket: 'Berat 29 kg · Tinggi 119 cm', warna: 'bg-pink', label: 'Akila' },
      { judul: '3 Nov 2026', ket: 'Kunjungan Posyandu', warna: 'bg-hijau', label: 'Akila' },
    ],
  },
]

export const notifikasi = [
  {
    judul: 'Hari Ini',
    isi: [
      { judul: 'Waktunya minum!', ket: 'Baru 4 dari 8 gelas hari ini', warna: 'bg-biru', label: '13.00' },
      { judul: 'Catat keuangan', ket: 'Bulan ke-3 belum diisi', warna: 'bg-pink', label: '09.00' },
    ],
  },
  {
    judul: 'Sebelumnya',
    isi: [
      { judul: 'Jadwal timbang Akila', ket: 'Jangan lupa ke Posyandu', warna: 'bg-hijau', label: 'Kemarin' },
      { judul: 'Artikel baru', ket: 'Panduan gizi seimbang keluarga', warna: 'bg-biru', label: '22 Des' },
    ],
  },
]
