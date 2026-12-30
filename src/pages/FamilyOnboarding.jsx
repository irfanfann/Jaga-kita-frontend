import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import { gabungAnggota } from '../lib/keluargaStore.js'
import { hapusDraft, muatDraft, simpanDraft } from '../lib/draftKeluarga.js'
import { tanggalHariIni, umurBulanPenuh } from '../lib/growth.js'

function baru() {
  return {
    id: globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2),
    nama: '', peran: 'Anak', lahir: '', sex: '', darah: '', mingguHamil: '',
    ukuran: [{ tanggal: tanggalHariIni(), berat: '', tinggi: '', posisi: '' }],
  }
}

function Input({ label, ...props }) {
  return <label className="auth-field"><span>{label}</span><input {...props}/></label>
}

function Pilih({ label, children, ...props }) {
  return <label className="auth-field"><span>{label}</span><select {...props}>{children}</select></label>
}

function Primary({ children, ...props }) {
  return <button className="auth-primary" {...props}>{children}</button>
}

function Editor({ awal, jenis = 'tambah', onSimpan, onBatal }) {
  const [a, setA] = useState(() => ({ ...awal, ukuran: [{ ...(awal.ukuran?.[0] || baru().ukuran[0]) }] }))
  const [error, setError] = useState('')
  const u = a.ukuran[0]
  const ubah = k => e => setA(v => ({ ...v, [k]: e.target.value }))
  const ubahUkur = k => e => setA(v => ({ ...v, ukuran: [{ ...v.ukuran[0], [k]: e.target.value }] }))
  const bulan = umurBulanPenuh(a.lahir, u.tanggal)
  const anak = a.peran === 'Anak'
  const hamil = a.peran === 'Ibu hamil'
  function simpan(e) {
    e.preventDefault()
    if (!a.nama.trim() || bulan === null || a.lahir > tanggalHariIni() || u.tanggal > tanggalHariIni())
      return setError('Periksa nama, tanggal lahir, dan tanggal pemeriksaan.')
    if (!(Number(u.berat) > 0) || !(Number(u.tinggi) > 0)) return setError('Isi berat dan tinggi lebih dari nol.')
    if (anak && !a.sex) return setError('Pilih jenis kelamin anak.')
    if (anak && bulan <= 60 && !u.posisi) return setError('Pilih posisi pengukuran.')
    if (hamil && !(Number(a.mingguHamil) >= 1 && Number(a.mingguHamil) <= 45)) return setError('Periksa usia kehamilan.')
    onSimpan({ ...a, nama: a.nama.trim(), mingguHamil: hamil ? Number(a.mingguHamil) : null,
      ukuran: [{ ...u, berat: Number(u.berat), tinggi: Number(u.tinggi) }] })
  }
  return <form className="auth-form" onSubmit={simpan}>
    <div className="auth-group">
      {jenis === 'tambah' && <>
        <strong>Data Anggota</strong>
        <Input label="Nama lengkap" value={a.nama} onChange={ubah('nama')} required/>
        <Pilih label="Hubungan" value={a.peran} onChange={ubah('peran')}>
          {['Anak', 'Ibu hamil', 'Ibu', 'Ayah', 'Lainnya'].map(v => <option key={v}>{v}</option>)}
        </Pilih>
        <Input label="Tanggal lahir" type="date" max={tanggalHariIni()} value={a.lahir} onChange={ubah('lahir')} required/>
        <Pilih label="Jenis kelamin" value={a.sex} onChange={ubah('sex')} required={anak}>
          <option value="">Pilih</option><option value="girls">Perempuan</option><option value="boys">Laki-laki</option>
        </Pilih>
      </>}
      {jenis === 'anak' && <Pilih label="Jenis kelamin" value={a.sex} onChange={ubah('sex')} required>
        <option value="">Pilih</option><option value="girls">Perempuan</option><option value="boys">Laki-laki</option>
      </Pilih>}
      {jenis === 'ibu' && <Input label="Nama ibu" value={a.nama} onChange={ubah('nama')} required/>}
      {jenis !== 'tambah' && <Input label="Tanggal lahir" type="date" max={tanggalHariIni()} value={a.lahir} onChange={ubah('lahir')} required/>}
    </div>
    <div className="auth-group">
      {jenis === 'tambah' && <strong>Data Kesehatan</strong>}
      {hamil && <Input label="Usia kehamilan (minggu)" type="number" min="1" max="45" step="1" value={a.mingguHamil} onChange={ubah('mingguHamil')} required/>}
      <Input label="Tinggi / panjang badan (cm)" type="number" min="0.01" step="any" value={u.tinggi} onChange={ubahUkur('tinggi')} required/>
      <Input label="Berat badan (kg)" type="number" min="0.01" step="any" value={u.berat} onChange={ubahUkur('berat')} required/>
      <Input label="Tanggal pemeriksaan" type="date" max={tanggalHariIni()} value={u.tanggal} onChange={ubahUkur('tanggal')} required/>
      {anak && bulan !== null && bulan <= 60 && <Pilih label="Posisi pengukuran" value={u.posisi} onChange={ubahUkur('posisi')} required>
        <option value="">Pilih</option><option value="telentang">Telentang</option><option value="berdiri">Berdiri</option>
      </Pilih>}
      {jenis === 'tambah' && <Pilih label="Golongan darah" value={a.darah} onChange={ubah('darah')}>
        <option value="">Belum diketahui</option>{['A', 'B', 'AB', 'O'].map(v => <option key={v}>{v}</option>)}
      </Pilih>}
    </div>
    {error && <p role="alert">{error}</p>}
    <Primary type="submit">{jenis === 'tambah' ? 'Simpan anggota' : 'Lanjut'}</Primary>
    {onBatal && <button type="button" onClick={onBatal}>Kembali ke daftar</button>}
  </form>
}

function tujuan(daftar) {
  if (daftar.some(a => a.peran === 'Anak')) return '/data-anak'
  if (daftar.some(a => a.peran === 'Ibu hamil')) return '/data-ibu-hamil'
  return '/selesai'
}

export function PilihAnggota() {
  const navigate = useNavigate()
  const [daftar, setDaftar] = useState(muatDraft)
  const [edit, setEdit] = useState(null)
  const [error, setError] = useState('')
  function ubah(next) {
    if (!simpanDraft(next)) { setError('Draft gagal disimpan.'); return false }
    setError(''); setDaftar(next); return true
  }
  function simpan(a) {
    const next = daftar.some(x => x.id === a.id) ? daftar.map(x => x.id === a.id ? a : x) : [...daftar, a]
    if (ubah(next)) setEdit(null)
  }
  function lanjut() {
    if (!daftar.length) return setError('Tambahkan setidaknya satu anggota.')
    const next = tujuan(daftar)
    if (next === '/selesai') {
      if (!gabungAnggota(daftar)) return setError('Data keluarga gagal disimpan.')
      hapusDraft()
    }
    navigate(next)
  }
  if (edit) return <AuthLayout tampilan="tambah" judul="Data Anggota">
    <Editor key={edit.id} awal={edit} onSimpan={simpan} onBatal={() => setEdit(null)}/>
    {error && <p role="alert">{error}</p>}
  </AuthLayout>
  return <AuthLayout judul="Tambahkan anggota keluarga" sub="Periksa data anggota sebelum melanjutkan." kembali={false}>
    {daftar.map(a => <button type="button" className="auth-member" key={a.id} onClick={() => setEdit(a)}>
      <span className="auth-member-avatar" aria-hidden="true">{a.peran === 'Anak' ? '🧒' : a.peran === 'Ayah' ? '👨' : '👩'}</span>
      <span className="flex-1 text-left"><strong>{a.nama}</strong><br/><small>{a.peran} · Edit</small></span><span>›</span>
    </button>)}
    {!daftar.length && <p>Belum ada anggota keluarga.</p>}
    <button type="button" className="auth-member-add" onClick={() => setEdit(baru())}>+ Tambahkan</button>
    {error && <p role="alert">{error}</p>}
    <Primary type="button" onClick={lanjut}>Lanjut</Primary>
  </AuthLayout>
}

function Tinjau({ jenis }) {
  const navigate = useNavigate()
  const [daftar, setDaftar] = useState(muatDraft)
  const [indeks, setIndeks] = useState(0)
  const [error, setError] = useState('')
  const peran = jenis === 'anak' ? 'Anak' : 'Ibu hamil'
  const pilihan = daftar.filter(a => a.peran === peran)
  const aktif = pilihan[indeks]
  function simpan(a) {
    const next = daftar.map(x => x.id === a.id ? a : x)
    if (!simpanDraft(next)) return setError('Draft gagal disimpan.')
    setDaftar(next)
    if (indeks + 1 < pilihan.length) { setIndeks(i => i + 1); return }
    if (jenis === 'anak' && next.some(x => x.peran === 'Ibu hamil')) { navigate('/data-ibu-hamil'); return }
    if (!gabungAnggota(next)) return setError('Data keluarga gagal disimpan.')
    hapusDraft()
    navigate('/selesai')
  }
  return <AuthLayout tampilan={jenis} kelamin={aktif?.sex === 'girls' ? 'Perempuan' : 'Laki-laki'}
    judul={jenis === 'anak' ? 'Data Kesehatan Anak' : 'Data Kesehatan Ibu Hamil'}
    sub="Periksa data pengukuran sebelum melanjutkan.">
    {aktif ? <>
      <p className="auth-sub">{aktif.nama} · {indeks + 1} dari {pilihan.length}</p>
      <Editor key={aktif.id} awal={aktif} jenis={jenis} onSimpan={simpan}/>
      {error && <p role="alert">{error}</p>}
    </> : <Link className="auth-primary" to="/pilih-anggota">Kembali ke daftar</Link>}
  </AuthLayout>
}

export function DataAnak() { return <Tinjau jenis="anak"/> }
export function DataIbuHamil() { return <Tinjau jenis="ibu"/> }
