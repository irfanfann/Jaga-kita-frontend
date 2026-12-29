import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import { supabase } from '../supabase.js'

function Primary({ hijau = false, children, ...props }) {
  return <button className={`auth-primary ${hijau ? 'auth-green' : ''}`} {...props}>{children}</button>
}

function Input({ label, ...props }) {
  return <label className="auth-field"><span>{label}</span><input {...props}/></label>
}

export function Welcome() {
  return (
    <AuthLayout kembali={false}>
      <h1>Selamat Datang di<br/>JagaKita</h1>
      <p className="auth-sub">Pantau kesehatan seluruh keluarga, dari ibu hamil hingga anak, dalam satu aplikasi yang mudah.</p>
      <Link className="auth-primary" to="/verifikasi">Daftar Akun</Link>
    </AuthLayout>
  )
}


export function Verifikasi() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [kode, setKode] = useState(Array(6).fill(''))
  const [terkirim, setTerkirim] = useState(false)
  const [detik, setDetik] = useState(30)
  const [loading, setLoading] = useState(false)
  const [pesan, setPesan] = useState('')

  const inputs = useRef([])

  useEffect(() => {
    if (!detik || !terkirim) return

    const timer = setTimeout(() => {
      setDetik(d => d - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [detik, terkirim])

  async function kirimOTP() {
    if (!email.trim()) {
      setPesan('Masukkan alamat email terlebih dahulu.')
      return
    }

    setLoading(true)
    setPesan('')

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: {
        shouldCreateUser: true
      }
    })

    setLoading(false)

    if (error) {
      setPesan(error.message)
      return
    }

    setTerkirim(true)
    setKode(Array(6).fill(''))
    setDetik(30)
    setPesan('Kode OTP berhasil dikirim. Silakan cek email kamu.')
  }

  function isi(index, value) {
    const digits = value.replace(/\D/g, '').slice(0, 6 - index)

    setKode(old => {
      const next = [...old]

      if (!digits) {
        next[index] = ''
      } else {
        [...digits].forEach((d, offset) => {
          next[index + offset] = d
        })
      }

      return next
    })

    if (digits) {
      inputs.current[Math.min(index + digits.length, 5)]?.focus()
    }
  }

  async function verifikasi(e) {
    e.preventDefault()

    if (!terkirim) {
      await kirimOTP()
      return
    }

    if (!kode.every(Boolean)) {
      setPesan('Masukkan kode OTP 6 digit.')
      return
    }

    setLoading(true)
    setPesan('')

    const { error } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: kode.join(''),
      type: 'email'
    })

    setLoading(false)

    if (error) {
      setPesan('Kode OTP salah atau sudah kedaluwarsa.')
      return
    }

    navigate('/jumlah-anggota')
  }

  return (
    <AuthLayout
      judul="Selamat Datang"
      sub="Masukkan email untuk menerima kode verifikasi JagaKita."
    >
      <form className="auth-form" onSubmit={verifikasi}>

        <Input
          label="Alamat Email"
          type="email"
          placeholder="contoh@email.com"
          value={email}
          onChange={e => {
            setEmail(e.target.value)
            setTerkirim(false)
            setKode(Array(6).fill(''))
            setPesan('')
          }}
          required
        />

        {terkirim && (
          <div className="auth-field">
            <span>Kode OTP</span>

            <div className="auth-otp">
              {kode.map((digit, i) => (
                <input
                  key={i}
                  ref={el => {
                    inputs.current[i] = el
                  }}
                  aria-label={`Kode OTP digit ${i + 1}`}
                  inputMode="numeric"
                  value={digit}
                  onChange={e => isi(i, e.target.value)}
                  onPaste={e => {
                    e.preventDefault()
                    isi(i, e.clipboardData.getData('text'))
                  }}
                  onKeyDown={e => {
                    if (e.key === 'Backspace' && !digit && i > 0) {
                      inputs.current[i - 1]?.focus()
                    }

                    if (e.key === 'ArrowLeft' && i > 0) {
                      inputs.current[i - 1]?.focus()
                    }

                    if (e.key === 'ArrowRight' && i < 5) {
                      inputs.current[i + 1]?.focus()
                    }
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {pesan && (
          <p role="status" style={{ fontSize: 13 }}>
            {pesan}
          </p>
        )}

        {terkirim && (
          <button
            className="auth-resend"
            type="button"
            disabled={detik > 0 || loading}
            onClick={kirimOTP}
          >
            Kirim ulang kode OTP{' '}
            {detik > 0 && `0:${String(detik).padStart(2, '0')}`}
          </button>
        )}

        <Primary hijau type="submit" disabled={loading}>
          {loading
            ? 'Memproses...'
            : terkirim
              ? 'Verifikasi'
              : 'Kirim Kode OTP'}
        </Primary>

      </form>
    </AuthLayout>
  )
}


export function JumlahAnggota() {
  const [jumlah, setJumlah] = useState(5)
  return (
    <AuthLayout tampilan="rumah" judul="Berapa anggota keluarga yang tinggal bersama kamu?" sub="Kami akan menyesuaikan pemantauan kesehatan sesuai jumlah anggota.">
      <div className="flex items-center justify-center gap-6 py-2">
        <button type="button" className="auth-counter" aria-label="Kurangi" onClick={() => setJumlah(n => Math.max(1, n - 1))}>−</button>
        <span className="text-2xl font-semibold">{jumlah}</span>
        <button type="button" className="auth-counter" aria-label="Tambah" onClick={() => setJumlah(n => Math.min(15, n + 1))}>+</button>
      </div>
      <Link className="auth-primary" to="/pilih-anggota">Lanjut</Link>
    </AuthLayout>
  )
}

export function PilihAnggota() {
  const navigate = useNavigate()
  const [daftar, setDaftar] = useState([{ nama: 'Ayah', umur: '40 Tahun' }, { nama: 'Ibu', umur: '38 Tahun' }, { nama: 'Anak', umur: '8 Tahun' }])
  const [buka, setBuka] = useState(false)
  const [nama, setNama] = useState('')
  const [hubungan, setHubungan] = useState('Anak')
  const [berat, setBerat] = useState('')
  const [tinggi, setTinggi] = useState('')
  const [golongan, setGolongan] = useState('')
  if (buka) return (
    <AuthLayout tampilan="tambah" judul="Tambah Anggota">
      <form className="auth-form" onSubmit={e => {
        e.preventDefault()
        setDaftar(old => [...old, { nama, umur: hubungan }])
        setNama(''); setHubungan('Anak'); setBerat(''); setTinggi(''); setGolongan(''); setBuka(false)
      }}>
        <div className="auth-group"><strong>Data Anggota</strong>
          <Input label="Nama lengkap" value={nama} onChange={e => setNama(e.target.value)} required/>
          <label className="auth-field">Hubungan<select value={hubungan} onChange={e => setHubungan(e.target.value)}>{['Anak','Ayah','Ibu','Lainnya'].map(v => <option key={v}>{v}</option>)}</select></label>
          <Input label="Tanggal lahir" type="date"/>
          <label className="auth-field">Jenis kelamin<select defaultValue=""><option value="">Pilih</option><option>Perempuan</option><option>Laki-laki</option></select></label>
        </div>
        <div className="auth-group"><strong>Data Kesehatan</strong>
          <Input label="Berat badan (kg)" type="number" min="0" step="any" value={berat} onChange={e => setBerat(e.target.value)}/>
          <Input label="Tinggi badan (cm)" type="number" min="0" step="any" value={tinggi} onChange={e => setTinggi(e.target.value)}/>
          <label className="auth-field">Golongan darah<select value={golongan} onChange={e => setGolongan(e.target.value)}><option value="">Pilih</option>{['A','B','AB','O'].map(v => <option key={v}>{v}</option>)}</select></label>
        </div>
        <Primary type="submit">Simpan Anggota</Primary>
        <button type="button" onClick={() => setBuka(false)}>Kembali ke daftar</button>
      </form>
    </AuthLayout>
  )
  return (
    <AuthLayout judul="Tambahkan anggota keluarga" sub="Pilih anggota keluarga yang ingin dipantau kesehatannya." kembali={false}>
      {daftar.map((a, i) => <div className="auth-member" key={i}>
        <span className="auth-member-avatar" aria-hidden="true">{a.nama === 'Ayah' ? '👨' : a.nama === 'Ibu' ? '👩' : '🧒'}</span>
        <div className="flex-1"><strong>{a.nama}</strong><br/><small>{a.umur}</small></div><span aria-hidden="true">›</span>
      </div>)}
      <button type="button" className="auth-member-add" onClick={() => setBuka(true)}>+ Tambahkan</button>
      <Primary type="button" onClick={() => navigate('/data-anak')}>Lanjut</Primary>
    </AuthLayout>
  )
}

export function DataAnak() {
  const navigate = useNavigate()
  const [kelamin, setKelamin] = useState('Perempuan')
  return (
    <AuthLayout tampilan="anak" kelamin={kelamin} judul="Data Kesehatan Anak" sub="Lengkapi informasi pertumbuhan anak yuk!">
      <form className="auth-form" onSubmit={e => { e.preventDefault(); navigate('/data-ibu-hamil') }}>
        <Input label="Tanggal Lahir" type="date"/>
        <div className="auth-mobile-gender">
          <span>Jenis Kelamin</span>
          <div>{['Perempuan', 'Laki-laki'].map(v => <button key={v} type="button" aria-pressed={kelamin === v} onClick={() => setKelamin(v)}>{v}</button>)}</div>
        </div>
        <Input label="Tinggi Badan (cm)" type="number" min="0" step="any" placeholder="0"/>
        <Input label="Berat Badan (kg)" type="number" min="0" step="any" placeholder="0"/>
        <Input label="Tanggal Pemeriksaan" type="date"/>
        <Primary hijau type="submit">Lanjut</Primary>
      </form>
    </AuthLayout>
  )
}

export function DataIbuHamil() {
  const navigate = useNavigate()
  return (
    <AuthLayout tampilan="ibu" judul="Data Kesehatan Ibu Hamil" sub="Lengkapi informasi kehamilan untuk pemantauan">
      <form className="auth-form" onSubmit={e => { e.preventDefault(); navigate('/selesai') }}>
        <Input label="Nama Ibu" placeholder="Nama lengkap" required/>
        <Input label="Tanggal Lahir" type="date"/>
        <Input label="Usia Kehamilan" type="number" min="0" placeholder="Minggu"/>
        <Input label="Tinggi Badan (cm)" type="number" min="0" step="any" placeholder="0"/>
        <Input label="Berat Badan (kg)" type="number" min="0" step="any" placeholder="0"/>
        <Input label="Tanggal Pemeriksaan" type="date"/>
        <Primary hijau type="submit">Lanjut</Primary>
      </form>
    </AuthLayout>
  )
}

export function Selesai() {
  return (
    <AuthLayout tampilan="selesai" kembali={false}>
      <h1>Selamat!</h1>
      <p className="auth-sub">Data keluarga sudah berhasil disimpan. Yuk mulai pantau kesehatan keluarga kamu.</p>
      <Link className="auth-primary" to="/">Lanjut ke Beranda</Link>
    </AuthLayout>
  )
}
