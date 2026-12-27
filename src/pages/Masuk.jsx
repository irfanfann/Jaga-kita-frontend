import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import { Button, Chip, Field } from '../components/ui.jsx'

export function Welcome() {
  return (
    <AuthLayout kembali={false}>
      <div className="text-[56px] leading-[52px] font-bold">
        <span className="text-biru">Jaga</span>
        <br />
        <span className="text-pink">Kita</span>
      </div>
      <h1 className="text-2xl md:text-[34px] font-semibold leading-tight mt-4">Selamat Datang di JagaKita</h1>
      <p className="text-sm md:text-base text-teks-redup">
        Pantau kesehatan seluruh keluarga, dari ibu hamil hingga anak, dalam satu aplikasi yang mudah.
      </p>
      <Link to="/verifikasi">
        <Button warna="pink" type="button">Daftar Akun</Button>
      </Link>
    </AuthLayout>
  )
}

export function Verifikasi() {
  const navigate = useNavigate()
  const [hp, setHp] = useState('')
  const [kode, setKode] = useState('')
  const [detik, setDetik] = useState(30)

  useEffect(() => {
    if (detik === 0) return
    const t = setTimeout(() => setDetik((d) => d - 1), 1000)
    return () => clearTimeout(t)
  }, [detik])

  return (
    <AuthLayout judul="Selamat Datang" sub="Masukkan nomor HP dan kode OTP yang kami kirimkan.">
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault()
          // TODO: verifikasi OTP ke backend.
          navigate('/jumlah-anggota')
        }}
      >
        <Field label="Nomor HP" type="tel" placeholder="+62 8xx xxxx xxxx" value={hp} onChange={(e) => setHp(e.target.value)} required />
        <Field label="Kode OTP" inputMode="numeric" maxLength={6} placeholder="6 digit" value={kode} onChange={(e) => setKode(e.target.value)} required />
        <button
          type="button"
          onClick={() => setDetik(30)}
          className="text-[13px] text-teks-redup text-left cursor-pointer"
        >
          Kirim ulang kode OTP {detik > 0 ? `0:${String(detik).padStart(2, '0')}` : '(tekan di sini)'}
        </button>
        <Button warna="biru" type="submit">Verifikasi</Button>
      </form>
    </AuthLayout>
  )
}

export function JumlahAnggota() {
  const [jumlah, setJumlah] = useState(5)
  const tombol = 'w-12 h-12 rounded-full bg-white shadow-kartu text-xl font-semibold cursor-pointer'
  return (
    <AuthLayout
      judul="Berapa anggota keluarga yang tinggal bersama kamu?"
      sub="Kami akan menyesuaikan pemantauan kesehatan sesuai jumlah anggota."
    >
      <div className="flex items-center justify-center gap-8 py-6">
        <button className={tombol} aria-label="Kurangi" onClick={() => setJumlah((j) => Math.max(1, j - 1))}>−</button>
        <span className="text-[56px] font-semibold w-20 text-center">{jumlah}</span>
        <button className={tombol} aria-label="Tambah" onClick={() => setJumlah((j) => Math.min(15, j + 1))}>+</button>
      </div>
      <Link to="/pilih-anggota">
        <Button warna="biru" type="button">Lanjut</Button>
      </Link>
    </AuthLayout>
  )
}

export function PilihAnggota() {
  const navigate = useNavigate()
  const [daftar, setDaftar] = useState([
    { nama: 'Ayah', umur: '40 Tahun' },
    { nama: 'Ibu', umur: '38 Tahun' },
    { nama: 'Anak', umur: '8 Tahun' },
  ])
  const [buka, setBuka] = useState(false)
  const [baru, setBaru] = useState({ nama: '', umur: '' })

  const tambah = () => {
    if (!baru.nama.trim()) return
    setDaftar([...daftar, { nama: baru.nama, umur: baru.umur ? `${baru.umur} Tahun` : '' }])
    setBaru({ nama: '', umur: '' })
    setBuka(false)
  }

  return (
    <AuthLayout judul="Anggota Keluarga" sub="Tambahkan anggota keluarga yang ingin dipantau kesehatannya">
      <div className="grid gap-3">
        {daftar.map((a, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-kartu px-5 py-3.5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-biru/20 grid place-items-center text-lg">👤</span>
            <div>
              <p className="text-base font-semibold">{a.nama}</p>
              <p className="text-sm text-teks-redup">{a.umur}</p>
            </div>
          </div>
        ))}

        {buka ? (
          <div className="bg-white rounded-2xl shadow-kartu p-4 grid gap-3">
            <Field label="Nama / hubungan" value={baru.nama} onChange={(e) => setBaru({ ...baru, nama: e.target.value })} />
            <Field label="Umur" inputMode="numeric" akhiran="tahun" value={baru.umur} onChange={(e) => setBaru({ ...baru, umur: e.target.value })} />
            <Button warna="pink" type="button" onClick={tambah}>Simpan</Button>
          </div>
        ) : (
          <button
            onClick={() => setBuka(true)}
            className="bg-white rounded-2xl border-2 border-dashed border-black/15 py-4 text-sm font-semibold text-teks-redup cursor-pointer"
          >
            <span className="text-2xl block leading-6">+</span>Tambahkan
          </button>
        )}
      </div>
      <Button warna="biru" type="button" onClick={() => navigate('/data-anak')}>Lanjut</Button>
    </AuthLayout>
  )
}

export function DataAnak() {
  const navigate = useNavigate()
  const [kelamin, setKelamin] = useState('Perempuan')
  return (
    <AuthLayout judul="Data Kesehatan Anak" sub="Lengkapi informasi pertumbuhan anak yuk!">
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault()
          navigate('/data-ibu-hamil')
        }}
      >
        <Field label="Nama Anak" required />
        <Field label="Tanggal Lahir" type="date" />
        <div>
          <span className="block text-xs font-medium text-teks-redup mb-1.5">Jenis Kelamin</span>
          <div className="flex gap-2">
            {['Perempuan', 'Laki-laki'].map((k) => (
              <Chip key={k} aktif={kelamin === k} warna="bg-pink" onClick={() => setKelamin(k)}>{k}</Chip>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Tinggi Badan" inputMode="decimal" akhiran="cm" />
          <Field label="Berat Badan" inputMode="decimal" akhiran="kg" />
        </div>
        <Field label="Tanggal Pemeriksaan" type="date" />
        <Button warna="biru" type="submit">Lanjut</Button>
      </form>
    </AuthLayout>
  )
}

export function DataIbuHamil() {
  const navigate = useNavigate()
  return (
    <AuthLayout judul="Data Kesehatan Ibu Hamil" sub="Lengkapi informasi kehamilan untuk pemantauan">
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault()
          navigate('/selesai')
        }}
      >
        <Field label="Nama Ibu" required />
        <Field label="Tanggal Lahir" type="date" />
        <Field label="Usia Kehamilan" inputMode="numeric" akhiran="minggu" />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Tinggi Badan" inputMode="decimal" akhiran="cm" />
          <Field label="Berat Badan" inputMode="decimal" akhiran="kg" />
        </div>
        <Field label="Tanggal Pemeriksaan" type="date" />
        <Button warna="biru" type="submit">Lanjut</Button>
      </form>
    </AuthLayout>
  )
}

export function Selesai() {
  return (
    <AuthLayout kembali={false}>
      <div className="text-center grid gap-3 justify-items-center">
        <span className="w-24 h-24 rounded-full bg-hijau text-white grid place-items-center text-5xl">✓</span>
        <h1 className="text-[32px] font-bold mt-2">Selamat!</h1>
        <p className="text-base text-teks-redup">Data keluarga sudah berhasil disimpan. Yuk mulai pantau kesehatan keluarga kamu.</p>
      </div>
      <Link to="/">
        <Button warna="hijau" type="button">Lanjut ke Beranda</Button>
      </Link>
    </AuthLayout>
  )
}
