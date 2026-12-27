import { useState } from 'react'
import { Chip, JudulHalaman } from '../components/ui.jsx'

const artikel = [
  { judul: 'Tips Menjaga Nafsu Makan Anak di Usia Balita', menit: 5, kategori: 'Anak', ikon: '🧒', warna: 'bg-pink/30' },
  { judul: 'Panduan Gizi Seimbang Untuk Keluarga', menit: 4, kategori: 'Gizi', ikon: '🥗', warna: 'bg-hijau/30' },
  { judul: 'Manfaat Jalan Kaki Setiap Hari untuk Ibu Hamil', menit: 3, kategori: 'Ibu Hamil', ikon: '🚶‍♀️', warna: 'bg-biru/30' },
  { judul: 'Kenapa Anak Perlu Ditimbang Rutin di Posyandu?', menit: 4, kategori: 'Anak', ikon: '⚖️', warna: 'bg-pink/30' },
  { judul: 'Camilan Sehat untuk Ibu Hamil', menit: 3, kategori: 'Ibu Hamil', ikon: '🍌', warna: 'bg-biru/30' },
  { judul: 'Mengenal Protein Hewani dan Nabati', menit: 5, kategori: 'Gizi', ikon: '🥚', warna: 'bg-hijau/30' },
]

const kategori = ['Semua', 'Anak', 'Ibu Hamil', 'Gizi']

export default function Edukasi() {
  const [aktif, setAktif] = useState('Semua')
  const [cari, setCari] = useState('')
  const tampil = artikel.filter(
    (a) => (aktif === 'Semua' || a.kategori === aktif) && a.judul.toLowerCase().includes(cari.toLowerCase()),
  )

  return (
    <>
      <JudulHalaman judul="Edukasi Kesehatan" />
      <div className="px-6 md:px-0 grid gap-4">
        <input
          type="search"
          placeholder="Cari artikel..."
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          className="w-full rounded-full bg-white shadow-kartu px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-biru/50"
        />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {kategori.map((k) => (
            <Chip key={k} aktif={aktif === k} onClick={() => setAktif(k)}>{k}</Chip>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {tampil.map((a) => (
            <article key={a.judul} className="bg-white rounded-kartu shadow-kartu overflow-hidden">
              {/* Ganti kotak ini dengan <img> foto artikel. */}
              <div className={`h-36 grid place-items-center text-6xl ${a.warna}`} aria-hidden="true">{a.ikon}</div>
              <div className="p-4 flex items-end justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold leading-snug">{a.judul}</h2>
                  <p className="text-[13px] text-teks-redup mt-1">{a.menit} menit baca</p>
                </div>
                <span className="w-8 h-8 shrink-0 rounded-full border border-teks-redup grid place-items-center text-teks-redup">›</span>
              </div>
            </article>
          ))}
          {tampil.length === 0 && <p className="text-sm text-teks-redup">Artikel tidak ditemukan.</p>}
        </div>
      </div>
    </>
  )
}
