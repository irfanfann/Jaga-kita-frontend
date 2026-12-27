import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card, JudulHalaman } from '../components/ui.jsx'

const TARGET_GELAS = 8
const ML_PER_GELAS = 250

export function AirMinum() {
  const [gelas, setGelas] = useState(4)
  const ml = gelas * ML_PER_GELAS

  return (
    <>
      <JudulHalaman judul="Air Minum" />
      <div className="px-6 md:px-0 grid gap-3.5 md:grid-cols-2 md:gap-6 md:items-start">
        <div className="grid gap-3.5">
          <div className="bg-biru text-white rounded-kartu p-5">
            <p className="text-[13px]">Target hari ini</p>
            <p className="text-[30px] font-bold leading-tight mt-1">{ml.toLocaleString('id-ID')} / 2.000 ml</p>
            <div className="h-2.5 rounded-full bg-white/30 mt-3 overflow-hidden">
              <div className="h-full bg-white rounded-full transition-all" style={{ width: `${(gelas / TARGET_GELAS) * 100}%` }} />
            </div>
            <p className="text-[13px] mt-2.5">{gelas} dari {TARGET_GELAS} gelas · 1 gelas = {ML_PER_GELAS} ml</p>
          </div>

          <Card judul="Gelas Hari Ini">
            <div className="flex flex-wrap gap-2.5 mb-4">
              {Array.from({ length: TARGET_GELAS }, (_, i) => (
                <span key={i} className={`w-8 h-8 rounded-full ${i < gelas ? 'bg-biru' : 'bg-biru/20'}`} />
              ))}
            </div>
            <Button warna="biru" type="button" onClick={() => setGelas((g) => Math.min(TARGET_GELAS, g + 1))}>
              + Minum 1 gelas ({ML_PER_GELAS} ml)
            </Button>
          </Card>

          <Link to="/pengingat-minum" className="rounded-full border-[1.5px] border-biru text-biru bg-white text-center py-3.5 text-[15px] font-semibold">
            Atur Pengingat Minum
          </Link>
        </div>

        <Card judul="Kebutuhan air agar tidak dehidrasi" className="!bg-biru/10 text-[13px]">
          {[
            ['Anak 4–8 tahun', '±1.600 ml = 6–7 gelas'],
            ['Dewasa normal', '±2.000 ml = 8 gelas'],
            ['Ibu hamil', '±2.300 ml = 9 gelas'],
          ].map(([a, b]) => (
            <div key={a} className="flex justify-between py-1.5">
              <span className="text-teks-redup">{a}</span>
              <span className="font-semibold">{b}</span>
            </div>
          ))}
          <p className="text-teks-redup mt-3">Rumus: 2.000 ml ÷ 250 ml per gelas = 8 kali minum</p>
        </Card>
      </div>
    </>
  )
}

// Membuat daftar jam pengingat dari jam mulai, jam selesai, dan jarak antar pengingat.
function buatJadwal(mulai, selesai, jarak) {
  const [jm] = mulai.split(':').map(Number)
  const [js] = selesai.split(':').map(Number)
  const hasil = []
  for (let j = jm; j <= js; j += jarak) hasil.push(`${String(j).padStart(2, '0')}:00`)
  return hasil
}

export function PengingatMinum() {
  const navigate = useNavigate()
  const [aktif, setAktif] = useState(true)
  const [jarak, setJarak] = useState(2)
  const [mulai, setMulai] = useState('07:00')
  const [selesai, setSelesai] = useState('21:00')
  const jadwal = buatJadwal(mulai, selesai, jarak)
  const kotak = 'w-full rounded-isian bg-isian px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-biru/50'

  return (
    <>
      <JudulHalaman judul="Pengingat Minum" />
      <div className="px-6 md:px-0 grid gap-3.5 md:grid-cols-2 md:gap-6 md:items-start">
        <Card className="grid gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-semibold">Pengingat Minum</p>
              <p className="text-[13px] text-teks-redup">{aktif ? 'Notifikasi aktif' : 'Notifikasi mati'}</p>
            </div>
            <button
              role="switch"
              aria-checked={aktif}
              aria-label="Aktifkan pengingat"
              onClick={() => setAktif(!aktif)}
              className={`w-12 h-7 rounded-full p-1 cursor-pointer transition ${aktif ? 'bg-hijau' : 'bg-black/20'}`}
            >
              <span className={`block w-5 h-5 rounded-full bg-white transition ${aktif ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          <label className="block">
            <span className="block text-xs font-medium text-teks-redup mb-1.5">Ulangi setiap</span>
            <select className={kotak} value={jarak} onChange={(e) => setJarak(Number(e.target.value))}>
              {[1, 2, 3, 4].map((j) => <option key={j} value={j}>{j} jam</option>)}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-xs font-medium text-teks-redup mb-1.5">Jam mulai</span>
              <input type="time" className={kotak} value={mulai} onChange={(e) => setMulai(e.target.value)} />
            </label>
            <label className="block">
              <span className="block text-xs font-medium text-teks-redup mb-1.5">Jam selesai</span>
              <input type="time" className={kotak} value={selesai} onChange={(e) => setSelesai(e.target.value)} />
            </label>
          </div>

          <div>
            <p className="text-xs font-medium text-teks-redup mb-2">Jadwal pengingat ({jadwal.length} kali)</p>
            <div className="flex flex-wrap gap-2">
              {jadwal.map((j) => (
                <span key={j} className="bg-biru text-white text-[13px] font-medium rounded-full px-3.5 py-1">{j}</span>
              ))}
            </div>
          </div>
        </Card>

        <div className="grid gap-3.5">
          <Card judul="Contoh notifikasi" className="!bg-biru/10">
            <div className="bg-white rounded-2xl p-4 shadow-kartu">
              <p className="text-[11px] text-teks-redup">JagaKita · sekarang</p>
              <p className="text-[15px] font-semibold mt-1">Waktunya minum! 💧</p>
              <p className="text-[13px] text-teks-redup">Baru 4 dari 8 gelas hari ini. Yuk minum 250 ml.</p>
            </div>
          </Card>
          {/* TODO: simpan ke backend / jadwalkan notifikasi (Notification API atau PWA). */}
          <Button warna="hijau" type="button" onClick={() => navigate(-1)}>Simpan Pengingat</Button>
        </div>
      </div>
    </>
  )
}
