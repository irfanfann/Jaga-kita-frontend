import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Button, Card, Field, JudulHalaman } from '../components/ui.jsx'
import { perbaruiAnggota, tambahAnggota, tambahUkuran, useKeluarga } from '../lib/keluargaStore.js'
import { referensiAnak, tanggalHariIni, umurBulanPenuh } from '../lib/growth.js'

const kosong = { nama: '', peran: 'Anak', lahir: '', sex: '', mingguHamil: '', berat: '', tinggi: '', tanggal: tanggalHariIni(), posisi: '' }

function Pilihan({ label, value, onChange, children, required }) {
  return <label className="block">
    <span className="block text-xs font-medium text-teks-redup mb-1.5">{label}</span>
    <select className="w-full rounded-isian bg-isian px-4 py-3 text-sm" value={value} onChange={onChange} required={required}>{children}</select>
  </label>
}

function EditIdentitas({ anggota }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ nama: anggota.nama || '', lahir: anggota.lahir || '', sex: anggota.sex || '' })
  const [error, setError] = useState('')
  const ubah = k => e => setForm(f => ({ ...f, [k]: e.target.value }))
  function simpan(e) {
    e.preventDefault()
    if (!form.nama.trim() || !form.lahir || form.lahir > tanggalHariIni()) return setError('Periksa nama dan tanggal lahir.')
    if (anggota.ukuran.some(u => umurBulanPenuh(form.lahir, u.tanggal) === null))
      return setError('Tanggal lahir harus sama dengan atau sebelum semua tanggal pemeriksaan.')
    if (anggota.peran === 'Anak' && !['boys', 'girls'].includes(form.sex)) return setError('Pilih jenis kelamin anak.')
    if (!perbaruiAnggota(anggota.id, { ...form, nama: form.nama.trim() })) return setError('Data gagal disimpan.')
    navigate(`/anggota/${anggota.id}`)
  }
  return <form onSubmit={simpan}>
    <JudulHalaman judul="Edit Data Anggota" />
    <div className="px-6 md:px-0 grid gap-4 max-w-xl">
      <Card className="grid gap-3.5">
        <Field label="Nama lengkap" value={form.nama} onChange={ubah('nama')} required />
        <Field label="Tanggal lahir" type="date" max={tanggalHariIni()} value={form.lahir} onChange={ubah('lahir')} required />
        {anggota.peran === 'Anak' && <Pilihan label="Jenis kelamin anak" value={form.sex} onChange={ubah('sex')} required>
          <option value="">Pilih</option><option value="boys">Laki-laki</option><option value="girls">Perempuan</option>
        </Pilihan>}
      </Card>
      {error && <p role="alert">{error}</p>}
      <Button warna="biru" type="submit">Simpan perubahan</Button>
    </div>
  </form>
}

export function TambahAnggota() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const idUkur = params.get('ukur')
  const idEdit = params.get('edit')
  const keluarga = useKeluarga()
  const terpilih = keluarga.find(a => a.id === idUkur)
  const [form, setForm] = useState(kosong)
  const [error, setError] = useState('')
  const ubah = k => e => setForm(f => ({ ...f, [k]: e.target.value }))
  const peran = terpilih?.peran || form.peran
  const lahir = terpilih?.lahir || form.lahir
  const umur = umurBulanPenuh(lahir, form.tanggal)
  const perluPosisi = peran === 'Anak' && umur !== null && umur <= 60
  if (idEdit) {
    const anggota = keluarga.find(a => a.id === idEdit)
    return anggota ? <EditIdentitas key={anggota.id} anggota={anggota} /> : <JudulHalaman judul="Anggota tidak ditemukan" />
  }

  function simpan(e) {
    e.preventDefault()
    setError('')
    if (idUkur && !terpilih) return setError('Anggota tidak ditemukan.')
    if (!terpilih && !form.nama.trim()) return setError('Isi nama anggota.')
    if (lahir && (lahir > form.tanggal || umur === null)) return setError('Tanggal pengukuran harus setelah atau sama dengan tanggal lahir.')
    if (!form.tanggal || form.tanggal > tanggalHariIni()) return setError('Periksa tanggal pengukuran.')
    const berat = Number(form.berat), tinggi = Number(form.tinggi)
    if (!Number.isFinite(berat) || !Number.isFinite(tinggi) || berat <= 0 || tinggi <= 0)
      return setError('Berat dan tinggi harus lebih dari nol.')
    if (perluPosisi && !form.posisi) return setError('Pilih posisi pengukuran.')
    const ukuran = { tanggal: form.tanggal, berat, tinggi, posisi: perluPosisi ? form.posisi : '' }
    const berhasil = terpilih ? tambahUkuran(terpilih.id, ukuran) : tambahAnggota({
      id: globalThis.crypto?.randomUUID?.() || (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)), nama: form.nama.trim(), peran,
      sex: peran === 'Anak' ? form.sex : '',
      mingguHamil: peran === 'Ibu hamil' ? Number(form.mingguHamil) : null,
      ukuran: [ukuran],
    })
    if (!berhasil) return setError('Data gagal disimpan di sesi browser ini.')
    navigate(terpilih ? `/anggota/${terpilih.id}` : '/profil')
  }

  return <form onSubmit={simpan}>
    <JudulHalaman judul={terpilih ? 'Tambah Pengukuran' : 'Tambah Anggota'} />
    <div className="px-6 md:px-0 grid gap-4 md:grid-cols-2 md:items-start">
      {!terpilih && <Card judul="Data Anggota" className="grid gap-3.5">
        <Field label="Nama lengkap" value={form.nama} onChange={ubah('nama')} required />
        <Pilihan label="Hubungan" value={form.peran} onChange={ubah('peran')} required>
          {['Anak', 'Ibu hamil', 'Ibu', 'Ayah', 'Lainnya'].map(v => <option key={v}>{v}</option>)}
        </Pilihan>
        <Field label="Tanggal lahir" type="date" max={tanggalHariIni()} value={form.lahir} onChange={ubah('lahir')} required />
        {peran === 'Anak' && <Pilihan label="Jenis kelamin anak" value={form.sex} onChange={ubah('sex')} required>
          <option value="">Pilih</option><option value="boys">Laki-laki</option><option value="girls">Perempuan</option>
        </Pilihan>}
        {peran === 'Ibu hamil' && <Field label="Usia kehamilan saat diukur (minggu)" type="number" min="1" max="45" step="1" value={form.mingguHamil} onChange={ubah('mingguHamil')} required />}
      </Card>}
      <div className="grid gap-3.5">
        <Card judul="Data Pengukuran" className="grid gap-3.5">
          {terpilih && <p>{terpilih.nama}</p>}
          <Field label="Tanggal pemeriksaan" type="date" max={tanggalHariIni()} value={form.tanggal} onChange={ubah('tanggal')} required />
          <Field label="Berat badan (kg)" type="number" min="0.01" step="any" value={form.berat} onChange={ubah('berat')} required />
          <Field label="Tinggi / panjang badan (cm)" type="number" min="0.01" step="any" value={form.tinggi} onChange={ubah('tinggi')} required />
          {perluPosisi && <>
            <p className="text-xs">Untuk usia ini, standar memakai {umur < 24 ? 'panjang telentang' : 'tinggi berdiri'}.</p>
            <Pilihan label="Posisi saat diukur" value={form.posisi} onChange={ubah('posisi')} required>
              <option value="">Pilih</option><option value="telentang">Telentang</option><option value="berdiri">Berdiri</option>
            </Pilihan>
          </>}
        </Card>
        {error && <p role="alert">{error}</p>}
        <Button warna="biru" type="submit">Simpan</Button>
        <p className="text-xs">Prototipe menyimpan data hanya selama sesi tab browser.</p>
      </div>
    </div>
  </form>
}

export function DetailAnggota() {
  const { id } = useParams()
  const keluarga = useKeluarga()
  const a = keluarga.find(x => x.id === id)
  if (!a) return <JudulHalaman judul="Anggota tidak ditemukan" />
  return <>
    <JudulHalaman judul="Detail Anggota" />
    <div className="px-6 md:px-0 grid gap-4 md:grid-cols-2 md:items-start">
      <Card judul={a.nama}>
        <p>{a.peran} · {a.lahir ? `Lahir ${a.lahir}` : 'Tanggal lahir belum diisi'}</p>
        {a.sex && <p>{a.sex === 'boys' ? 'Laki-laki' : 'Perempuan'}</p>}
        {a.darah && <p>Golongan darah {a.darah}</p>}
        {a.peran === 'Ibu hamil' && <p>Usia kehamilan awal tercatat {a.mingguHamil} minggu</p>}
        <Link className="block mt-4 text-biru font-semibold" to={`/anggota/tambah?edit=${a.id}`}>Edit data anggota</Link>
        <Link className="block mt-4 text-biru font-semibold" to={`/anggota/tambah?ukur=${a.id}`}>+ Tambah pengukuran</Link>
      </Card>
      <Card judul="Riwayat Pengukuran">
        {[...a.ukuran].reverse().map((u, i) => {
          const ref = referensiAnak(a, u)
          const sesuai = ref && u.posisi === (ref.bulan < 24 ? 'telentang' : 'berdiri')
          return <div key={`${u.tanggal}-${i}`} className="py-3 border-b border-black/10">
            <strong>{u.tanggal}</strong>
            <p>{u.berat} kg · {u.tinggi} cm</p>
            {sesuai ? <p className="text-sm mt-2">Usia {ref.bulan} bulan. Median WHO bulanan untuk jenis kelamin ini {ref.berat} kg dan {ref.tinggi} cm.</p>
              : <p className="text-sm mt-2">{!a.lahir ? 'Isi tanggal lahir melalui Edit data anggota agar usia saat pemeriksaan dapat dihitung.'
                : a.peran === 'Anak' && !['boys', 'girls'].includes(a.sex) ? 'Lengkapi jenis kelamin anak melalui Edit data anggota.'
                : ref ? 'Posisi pengukuran berbeda dari acuan. Periksa pengukuran sebelum membandingkan.'
                : 'Tidak ada pembandingan dengan tabel anak 0–5 tahun untuk data ini.'}</p>}
          </div>
        })}
        <p className="text-xs mt-3">Median adalah acuan deskriptif. Penilaian pertumbuhan perlu pengukuran berkala dan tenaga kesehatan.</p>
      </Card>
    </div>
  </>
}
