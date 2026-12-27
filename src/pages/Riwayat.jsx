import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Baris, Card, Chip, JudulHalaman, KotakIkon } from '../components/ui.jsx'

const bulan = ['Jan', 'Feb', 'Mar', 'Jul', 'Sep']

// Data contoh. Ganti dengan data dari backend.
const orang = {
  Anak: {
    nama: 'Akila', ket: '8 tahun', ikon: '🧒', warna: 'bg-hijau',
    seri: {
      Berat: { satuan: 'kg', nilai: [24, 25.5, 27, 28.5, 30], warna: '#7fa1dd' },
      Tinggi: { satuan: 'cm', nilai: [112, 114, 116, 118, 120], warna: '#e093c8' },
    },
    terbaru: { judul: '14 Des 2026', ket: 'Berat 30 kg · Tinggi 120 cm' },
  },
  'Ibu Hamil': {
    nama: 'Bunda', ket: 'Hamil 24 minggu', ikon: '👩', warna: 'bg-pink',
    seri: {
      Berat: { satuan: 'kg', nilai: [52, 54, 56, 58, 60], warna: '#7fa1dd' },
      Tinggi: { satuan: 'cm', nilai: [160, 160, 160, 160, 160], warna: '#e093c8' },
    },
    terbaru: { judul: '14 Des 2026', ket: 'Berat 60 kg · Tinggi 160 cm' },
  },
}

// Grafik garis sederhana dari SVG (tanpa library). Kalau butuh grafik lebih lengkap, pakai Recharts.
function Grafik({ seri }) {
  const { nilai, warna, satuan } = seri
  const min = Math.min(...nilai) - 2
  const max = Math.max(...nilai) + 2
  const x = (i) => 40 + (i * 260) / (nilai.length - 1)
  const y = (v) => 150 - ((v - min) / (max - min)) * 120
  const titik = nilai.map((v, i) => `${x(i)},${y(v)}`).join(' ')
  const garis = [0, 1, 2, 3].map((i) => min + ((max - min) * i) / 3)

  return (
    <svg viewBox="0 0 320 190" className="w-full" role="img" aria-label={`Grafik ${satuan} per bulan`}>
      {garis.map((g) => (
        <g key={g}>
          <line x1="40" x2="300" y1={y(g)} y2={y(g)} stroke="#e5e5e5" />
          <text x="34" y={y(g) + 4} fontSize="10" fill="#6b6b6b" textAnchor="end">{Math.round(g)}</text>
        </g>
      ))}
      <polyline points={titik} fill="none" stroke={warna} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {nilai.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r="4.5" fill="#fff" stroke={warna} strokeWidth="2.5" />
      ))}
      {bulan.map((b, i) => (
        <text key={b} x={x(i)} y="178" fontSize="11" fill="#6b6b6b" textAnchor="middle">{b}</text>
      ))}
    </svg>
  )
}

export default function Riwayat() {
  const [tab, setTab] = useState('Anak')
  const [metrik, setMetrik] = useState('Berat')
  const o = orang[tab]

  return (
    <>
      <JudulHalaman judul="Riwayat Kesehatan" kembali={false} />
      <div className="px-6 md:px-0 grid gap-4">
        <div className="flex gap-2">
          {Object.keys(orang).map((k) => (
            <Chip key={k} aktif={tab === k} onClick={() => setTab(k)}>{k}</Chip>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-[2fr_1fr] md:gap-6 md:items-start">
          <div className="grid gap-4">
            <Card className="flex items-center gap-3.5">
              <KotakIkon ikon={o.ikon} warna={o.warna} ukuran="w-12 h-12 text-2xl rounded-full" />
              <div>
                <p className="text-base font-semibold">{o.nama}</p>
                <p className="text-[13px] text-teks-redup">{o.ket}</p>
              </div>
            </Card>

            <Card judul="Grafik Pertumbuhan">
              <div className="flex gap-2 mb-3">
                {Object.keys(o.seri).map((m) => (
                  <Chip key={m} aktif={metrik === m} warna={m === 'Berat' ? 'bg-biru' : 'bg-pink'} onClick={() => setMetrik(m)}>
                    {m} ({o.seri[m].satuan})
                  </Chip>
                ))}
              </div>
              <Grafik seri={o.seri[metrik]} />
            </Card>
          </div>

          <Card judul="Catatan Terbaru">
            <Baris judul={o.terbaru.judul} ket={o.terbaru.ket} warna="bg-pink" />
            <Link to="/riwayat/catatan" className="block text-center text-sm font-semibold text-biru pt-3">
              Lihat Semua
            </Link>
          </Card>
        </div>
      </div>
    </>
  )
}
