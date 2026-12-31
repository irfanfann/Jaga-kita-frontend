import { Link, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/jaga-kita.svg'
import anakPerempuan from '../assets/anak-perempuan.svg'
import anakLakiLaki from '../assets/anak-laki-laki.svg'
import { AuthArt } from './AuthArt.jsx'
import './AuthLayout.css'

export default function AuthLayout({ judul, sub, kembali = true, tampilan = 'welcome', kelamin, children }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const halaman = pathname.split('/').filter(Boolean).at(-1) || 'masuk'
  const kesehatan = tampilan === 'anak' || tampilan === 'ibu'
  return (
    <div className={`auth-screen auth-${tampilan} auth-page-${halaman} ${kelamin === 'Perempuan' ? 'auth-anak-perempuan' : ''}`}>
      <aside className="auth-visual">
        {!kesehatan && <div className="auth-decor" aria-hidden="true">
          <i className="auth-circle auth-circle-pink"/><i className="auth-circle auth-circle-blue"/>
          <i className="auth-circle auth-circle-small"/><i className="auth-circle auth-circle-low"/>
          <i className="auth-circle auth-circle-green"/>
        </div>}
        <div className="auth-art">
          {tampilan === 'rumah' || tampilan === 'selesai'
            ? <AuthArt jenis={tampilan}/>
            : <img className="auth-logo" src={logo} alt=""/>}
          {kesehatan && <span className="auth-mobile-person" aria-hidden="true">
            {tampilan === 'anak'
              ? <img src={kelamin === 'Perempuan' ? anakPerempuan : anakLakiLaki} alt=""/>
              : <AuthArt jenis={tampilan}/>}
          </span>}
        </div>
        {halaman === 'pilih-anggota' && tampilan !== 'tambah' && <div className="auth-mobile-family"><AuthArt jenis="keluarga"/></div>}
        {tampilan === 'selesai' && <img className="auth-mobile-success-logo" src={logo} alt=""/>}
        {kesehatan && <div className="auth-visual-caption"><h1>{judul}</h1><p>{sub}</p></div>}
      </aside>
      <main className="auth-main">
        {kembali && <button type="button" className="auth-back" onClick={() => navigate(-1)}>← Kembali</button>}
        <div className="auth-content">
          {halaman === 'verifikasi' && <Link className="auth-return-link" to="/masuk">← Kembali</Link>}
          {!kesehatan && judul && <h1 className="auth-title">{judul}</h1>}
          {!kesehatan && sub && <p className="auth-sub">{sub}</p>}
          {children}
          {halaman === 'verifikasi' && <nav className="account-options" aria-label="Pilihan akun">
            <Link to="/login">Masuk ke akun</Link>
          </nav>}
        </div>
      </main>
    </div>
  )
}
