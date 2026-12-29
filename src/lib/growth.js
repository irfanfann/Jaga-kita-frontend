import { WHO_GROWTH } from '../data/who-growth.js'

// Tanggal ISO dibaca sebagai tanggal kalender lokal, tanpa pergeseran zona waktu.
export function tanggalHariIni() {
  const d = new Date()
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}

function bagianTanggal(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return null
  const [y, m, d] = iso.split('-').map(Number)
  const tanggal = new Date(Date.UTC(y, m - 1, d))
  if (tanggal.getUTCFullYear() !== y || tanggal.getUTCMonth() !== m - 1 || tanggal.getUTCDate() !== d) return null
  return { y, m, d }
}

export function umurBulanPenuh(lahir, ukur) {
  const a = bagianTanggal(lahir), b = bagianTanggal(ukur)
  if (!a || !b || ukur < lahir) return null
  let bulan = (b.y - a.y) * 12 + b.m - a.m
  const akhirBulan = new Date(Date.UTC(b.y, b.m, 0)).getUTCDate()
  if (b.d < Math.min(a.d, akhirBulan)) bulan--
  return bulan
}

// Perbandingan deskriptif terhadap tabel bulanan WHO.
// Tidak menghasilkan diagnosis atau kategori status gizi.
export function referensiAnak(anggota, ukuran) {
  if (anggota.peran !== 'Anak' || !['boys', 'girls'].includes(anggota.sex)) return null
  const bulan = umurBulanPenuh(anggota.lahir, ukuran.tanggal)
  if (bulan === null || bulan > 60) return null
  const a = bagianTanggal(anggota.lahir), b = bagianTanggal(ukuran.tanggal)
  // Tabel yang tersedia berakhir pada usia 60 bulan.
  if (bulan === 60 && (b.y * 12 + b.m > a.y * 12 + a.m + 60 || b.d > a.d)) return null
  const berat = WHO_GROWTH.wfa[anggota.sex][bulan]
  const tinggi = WHO_GROWTH.lhfa[anggota.sex][bulan]
  if (!berat || !tinggi) return null
  return { bulan, berat: berat.M, tinggi: tinggi.M, posisi: bulan < 24 ? 'Panjang telentang' : 'Tinggi berdiri' }
}
