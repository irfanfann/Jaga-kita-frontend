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

export { PilihAnggota, DataAnak, DataIbuHamil } from './FamilyOnboarding.jsx'

export function Selesai() {
  return (
    <AuthLayout tampilan="selesai" kembali={false}>
      <h1>Selamat!</h1>
      <p className="auth-sub">Data keluarga sudah berhasil disimpan. Yuk mulai pantau kesehatan keluarga kamu.</p>
      <Link className="auth-primary" to="/beranda">Lanjut ke Beranda</Link>
    </AuthLayout>
  )
}
