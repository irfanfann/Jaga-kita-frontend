import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card, JudulHalaman } from '../components/ui.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const ML_PER_GELAS = 250
const DEFAULT_TARGET_ML = 2000

const DEFAULT_REMINDER = {
  enabled: true,
  intervalHours: 2,
  startTime: '07:00',
  endTime: '21:00',
  slots: ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00', '19:00', '21:00'],
  soundEnabled: true,
}

function buatJadwal(mulai, selesai, jarak) {
  const [jm] = mulai.split(':').map(Number)
  const [js] = selesai.split(':').map(Number)
  if (!Number.isFinite(jm) || !Number.isFinite(js)) return []
  const step = Math.max(1, Number(jarak) || 2)
  const hasil = []
  for (let j = jm; j <= js; j += step) {
    hasil.push(`${String(j).padStart(2, '0')}:00`)
  }
  return hasil
}

function bunyiAlarmAir() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const now = ctx.currentTime

    ;[523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + i * 0.14)
      gain.gain.setValueAtTime(0.001, now + i * 0.14)
      gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.14 + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.35)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + i * 0.14)
      osc.stop(now + i * 0.14 + 0.36)
    })
  } catch {
    // Abaikan jika browser memblokir audio sebelum interaksi pengguna
  }
}

async function picuNotifikasiBrowser(judul, body, soundEnabled) {
  if (soundEnabled) bunyiAlarmAir()
  if (typeof window === 'undefined' || !('Notification' in window)) return
  if (Notification.permission === 'granted') {
    new Notification(judul, { body })
  }
}

export function AirMinum() {
  const [gelas, setGelas] = useState(4)
  const [targetMl, setTargetMl] = useState(DEFAULT_TARGET_ML)
  const [saving, setSaving] = useState(false)
  const [reminder, setReminder] = useState(DEFAULT_REMINDER)
  const [bannerAlarm, setBannerAlarm] = useState('')
  const firedSlotRef = useRef('')

  const targetGelas = Math.max(1, Math.round(targetMl / ML_PER_GELAS))
  const ml = gelas * ML_PER_GELAS
  const persen = Math.min(100, (gelas / targetGelas) * 100)

  useEffect(() => {
    let aktif = true
    async function muatData() {
      try {
        const [waterRes, remRes] = await Promise.all([
          fetch(`${API_URL}/api/water?kategori=dewasa`),
          fetch(`${API_URL}/api/water/reminder`),
        ])
        if (aktif && waterRes.ok) {
          const w = await waterRes.json()
          if (typeof w.glasses === 'number') setGelas(w.glasses)
          if (typeof w.targetMl === 'number') setTargetMl(w.targetMl)
        }
        if (aktif && remRes.ok) {
          const r = await remRes.json()
          setReminder({ ...DEFAULT_REMINDER, ...r })
        }
      } catch {
        // Pertahankan nilai awal jika backend belum menyala
      }
    }
    muatData()
    return () => {
      aktif = false
    }
  }, [])

  useEffect(() => {
    if (!reminder.enabled) return
    const slots = Array.isArray(reminder.slots) && reminder.slots.length > 0
      ? reminder.slots
      : buatJadwal(reminder.startTime, reminder.endTime, reminder.intervalHours)

    const cekWaktu = () => {
      const now = new Date()
      const jamMenit = now.toTimeString().slice(0, 5)
      const key = `${now.toISOString().slice(0, 10)}-${jamMenit}`
      if (slots.includes(jamMenit) && firedSlotRef.current !== key) {
        firedSlotRef.current = key
        const pesan = `Baru ${gelas} dari ${targetGelas} gelas hari ini. Yuk minum ${ML_PER_GELAS} ml.`
        setBannerAlarm(`Waktunya minum! ${pesan}`)
        picuNotifikasiBrowser('Waktunya minum! 💧', pesan, reminder.soundEnabled)
      }
    }

    cekWaktu()
    const timer = setInterval(cekWaktu, 30000)
    return () => clearInterval(timer)
  }, [reminder, gelas, targetGelas])

  async function tambahGelas() {
    if (saving || gelas >= targetGelas) return
    setSaving(true)
    const nextOptimistic = Math.min(targetGelas, gelas + 1)
    setGelas(nextOptimistic)
    setBannerAlarm('')
    try {
      const res = await fetch(`${API_URL}/api/water/drink`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kategori: 'dewasa', ml: ML_PER_GELAS, deltaGlasses: 1 }),
      })
      if (res.ok) {
        const json = await res.json()
        if (typeof json.data?.glasses === 'number') setGelas(json.data.glasses)
        if (typeof json.data?.targetMl === 'number') setTargetMl(json.data.targetMl)
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <JudulHalaman judul="Air Minum" />
      <div className="px-6 md:px-0 grid gap-3.5 md:grid-cols-2 md:gap-6 md:items-start">
        <div className="grid gap-3.5">
          {bannerAlarm && (
            <div className="rounded-kartu bg-biru/15 border border-biru/40 px-4 py-3 flex items-center justify-between gap-3 text-sm">
              <span className="font-medium text-teks">💧 {bannerAlarm}</span>
              <button
                type="button"
                onClick={() => setBannerAlarm('')}
                className="text-xs font-semibold text-biru shrink-0"
              >
                Tutup
              </button>
            </div>
          )}

          <div className="bg-biru text-white rounded-kartu p-5">
            <p className="text-[13px]">Target hari ini</p>
            <p className="text-[30px] font-bold leading-tight mt-1">
              {ml.toLocaleString('id-ID')} / {targetMl.toLocaleString('id-ID')} ml
            </p>
            <div className="h-2.5 rounded-full bg-white/30 mt-3 overflow-hidden">
              <div className="h-full bg-white rounded-full transition-all" style={{ width: `${persen}%` }} />
            </div>
            <p className="text-[13px] mt-2.5">
              {gelas} dari {targetGelas} gelas · 1 gelas = {ML_PER_GELAS} ml
            </p>
          </div>

          <Card judul="Gelas Hari Ini">
            <div className="flex flex-wrap gap-2.5 mb-4">
              {Array.from({ length: targetGelas }, (_, i) => (
                <span key={i} className={`w-8 h-8 rounded-full ${i < gelas ? 'bg-biru' : 'bg-biru/20'}`} />
              ))}
            </div>
            <Button warna="biru" type="button" disabled={saving || gelas >= targetGelas} onClick={tambahGelas}>
              {saving ? 'Menyimpan...' : `+ Minum 1 gelas (${ML_PER_GELAS} ml)`}
            </Button>
          </Card>

          <Link
            to="/pengingat-minum"
            className="rounded-full border-[1.5px] border-biru text-biru bg-white text-center py-3.5 text-[15px] font-semibold"
          >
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

export function PengingatMinum() {
  const navigate = useNavigate()
  const [aktif, setAktif] = useState(true)
  const [jarak, setJarak] = useState(2)
  const [mulai, setMulai] = useState('07:00')
  const [selesai, setSelesai] = useState('21:00')
  const [suaraAktif, setSuaraAktif] = useState(true)
  const [gelasHariIni, setGelasHariIni] = useState(4)
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')

  const jadwal = buatJadwal(mulai, selesai, jarak)
  const kotak = 'w-full rounded-isian bg-isian px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-biru/50'

  useEffect(() => {
    let mounted = true
    async function muatPengingat() {
      try {
        const [remRes, waterRes] = await Promise.all([
          fetch(`${API_URL}/api/water/reminder`),
          fetch(`${API_URL}/api/water?kategori=dewasa`),
        ])
        if (mounted && remRes.ok) {
          const r = await remRes.json()
          if (typeof r.enabled === 'boolean') setAktif(r.enabled)
          if (typeof r.intervalHours === 'number') setJarak(r.intervalHours)
          if (r.startTime) setMulai(r.startTime)
          if (r.endTime) setSelesai(r.endTime)
          if (typeof r.soundEnabled === 'boolean') setSuaraAktif(r.soundEnabled)
        }
        if (mounted && waterRes.ok) {
          const w = await waterRes.json()
          if (typeof w.glasses === 'number') setGelasHariIni(w.glasses)
        }
      } catch {
        // Gunakan nilai awal
      }
    }
    muatPengingat()
    return () => {
      mounted = false
    }
  }, [])

  async function toggleAktif() {
    const next = !aktif
    setAktif(next)
    if (next && typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission()
    }
  }

  async function tesNotifikasi() {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission()
    }
    const pesan = `Baru ${gelasHariIni} dari 8 gelas hari ini. Yuk minum ${ML_PER_GELAS} ml.`
    await picuNotifikasiBrowser('Waktunya minum! 💧', pesan, suaraAktif)
    setStatusMsg('Notifikasi & suara percobaan diputar.')
  }

  async function simpanPengingat() {
    setSaving(true)
    setStatusMsg('')
    try {
      const res = await fetch(`${API_URL}/api/water/reminder`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enabled: aktif,
          intervalHours: jarak,
          startTime: mulai,
          endTime: selesai,
          slots: jadwal,
          soundEnabled: suaraAktif,
        }),
      })
      if (!res.ok) throw new Error('Gagal menyimpan pengingat')
      navigate(-1)
    } catch (err) {
      setStatusMsg(err.message)
    } finally {
      setSaving(false)
    }
  }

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
              type="button"
              role="switch"
              aria-checked={aktif}
              aria-label="Aktifkan pengingat"
              onClick={toggleAktif}
              className={`w-12 h-7 rounded-full p-1 cursor-pointer transition ${aktif ? 'bg-hijau' : 'bg-black/20'}`}
            >
              <span className={`block w-5 h-5 rounded-full bg-white transition ${aktif ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          <label className="flex items-center justify-between text-sm">
            <span className="text-teks-redup">Suara alarm notifikasi</span>
            <input
              type="checkbox"
              checked={suaraAktif}
              onChange={(e) => setSuaraAktif(e.target.checked)}
              className="w-4 h-4 accent-biru cursor-pointer"
            />
          </label>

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
              <p className="text-[13px] text-teks-redup">
                Baru {gelasHariIni} dari 8 gelas hari ini. Yuk minum {ML_PER_GELAS} ml.
              </p>
            </div>
            <button
              type="button"
              onClick={tesNotifikasi}
              className="mt-3 text-xs font-semibold text-biru hover:underline"
            >
              Tes Notifikasi & Suara Sekarang
            </button>
          </Card>

          {statusMsg && <p className="text-xs text-teks-redup">{statusMsg}</p>}

          <Button warna="hijau" type="button" disabled={saving} onClick={simpanPengingat}>
            {saving ? 'Menyimpan...' : 'Simpan Pengingat'}
          </Button>
        </div>
      </div>
    </>
  )
}
