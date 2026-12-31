import { Button, Card, JudulHalaman } from '../components/ui.jsx'
import { tanggalLokal, useSesi } from '../lib/useSesi.js'

const TARGET = 8
const PER_GELAS = 250
const isian = 'w-full rounded-isian bg-isian px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-biru/50'

function buatJadwal(mulai, selesai, jarak) {
  const menit = jam => {
    const [h, m] = jam.split(':').map(Number)
    return h * 60 + m
  }
  const awal = menit(mulai), akhir = menit(selesai)
  if (!Number.isFinite(awal) || !Number.isFinite(akhir) || awal > akhir || jarak < 1) return []
  const hasil = []
  for (let t = awal; t <= akhir; t += jarak * 60) {
    hasil.push(String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'))
  }
  return hasil
}

export function PengingatMinum() {
  const [catatan, setCatatan] = useSesi('jagakita.air.v1', {})
  const [pengaturan, setPengaturan] = useSesi('jagakita.pengingat.v1', {
    aktif: true, jarak: 2, mulai: '07:00', selesai: '21:00',
  })
  const { aktif, jarak, mulai, selesai } = pengaturan
  const hari = tanggalLokal()
  const gelas = Number(catatan[hari]) || 0
  const jadwal = buatJadwal(mulai, selesai, jarak)
  const ubah = (k, v) => setPengaturan(p => ({ ...p, [k]: v }))
  const tambah = n => setCatatan(c => ({ ...c, [hari]: Math.max(0, (Number(c[hari]) || 0) + n) }))
  return <>
    <JudulHalaman judul="Pengingat Minum" />
    <div className="px-6 md:px-0 grid gap-4 md:grid-cols-2 md:items-start">
      <div className="grid gap-4">
        <Card className="!bg-biru text-white">
          <p className="text-sm">Asupan air hari ini</p>
          <p className="text-[30px] font-bold">{(gelas * PER_GELAS).toLocaleString('id-ID')} / {(TARGET * PER_GELAS).toLocaleString('id-ID')} ml</p>
          <div className="h-2.5 rounded-full bg-white/30 mt-3 overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: `${Math.min(100, gelas / TARGET * 100)}%` }}/>
          </div>
          <p className="text-sm mt-2">{gelas} dari {TARGET} gelas · 1 gelas = {PER_GELAS} ml</p>
        </Card>
        <Card judul="Catat air minum" className="grid gap-3">
          <div className="flex flex-wrap gap-2" aria-label="Progres gelas">
            {Array.from({ length: TARGET }, (_, i) => <span key={i} className={`w-8 h-8 rounded-full ${i < gelas ? 'bg-biru' : 'bg-biru/20'}`}/>)}
          </div>
          <Button warna="biru" type="button" onClick={() => tambah(1)}>+ Minum 1 gelas ({PER_GELAS} ml)</Button>
          <button type="button" disabled={!gelas} onClick={() => tambah(-1)} className="text-sm text-biru disabled:opacity-40">Kurangi 1 gelas</button>
          <p className="text-xs text-teks-redup">Target ini contoh pencatatan. Kebutuhan air tiap orang dapat berbeda.</p>
        </Card>
      </div>
      <Card judul="Jadwal pengingat" className="grid gap-4">
        <button type="button" role="switch" aria-checked={aktif} onClick={() => ubah('aktif', !aktif)}
          className="flex items-center justify-between gap-3">
          <span>{aktif ? 'Pengingat aktif' : 'Pengingat nonaktif'}</span>
          <span className={`w-12 h-7 rounded-full p-1 ${aktif ? 'bg-hijau' : 'bg-black/20'}`}>
            <span className={`block w-5 h-5 rounded-full bg-white ${aktif ? 'translate-x-5' : ''}`}/>
          </span>
        </button>
        <label className="grid gap-1 text-sm">Ulangi setiap
          <select className={isian} value={jarak} onChange={e => ubah('jarak', Number(e.target.value))}>
            {[1, 2, 3, 4].map(j => <option key={j} value={j}>{j} jam</option>)}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-1 text-sm">Jam mulai<input type="time" className={isian} value={mulai} onChange={e => ubah('mulai', e.target.value)}/></label>
          <label className="grid gap-1 text-sm">Jam selesai<input type="time" className={isian} value={selesai} onChange={e => ubah('selesai', e.target.value)}/></label>
        </div>
        {aktif && (jadwal.length ? <div className="flex flex-wrap gap-2">
          {jadwal.map(j => <span key={j} className="rounded-full bg-biru text-white px-3 py-1 text-sm">{j}</span>)}
        </div> : <p role="status">Periksa jam mulai dan selesai.</p>)}
        <p className="text-xs text-teks-redup">Jadwal disimpan selama sesi tab. Pengiriman notifikasi belum tersedia.</p>
      </Card>
    </div>
  </>
}

export function AirMinum() { return <PengingatMinum/> }
