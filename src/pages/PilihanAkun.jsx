import { Link } from 'react-router-dom'
import logo from '../assets/jaga-kita.svg'
import './PilihanAkun.css'

function Bingkai({ children }) {
  return <main className="account-welcome">
    <aside className="account-visual" aria-label="JagaKita">
      <i className="account-circle pink"/><i className="account-circle blue"/>
      <i className="account-circle small"/><i className="account-circle low"/><i className="account-circle green"/>
      <img src={logo} alt="JagaKita"/>
    </aside>
    <section className="account-main"><div className="account-card">{children}</div></section>
  </main>
}

export function PilihanAkun() {
  return <Bingkai>
    <p className="account-label">JAGA KITA</p>
    <h1>Selamat datang!</h1>
    <p>Pantau kesehatan keluarga dalam satu aplikasi. Pilih langkah untuk melanjutkan.</p>
    <Link className="account-primary" to="/verifikasi">Daftar akun</Link>
    <Link className="account-secondary" to="/login">Masuk ke akun</Link>
  </Bingkai>
}

export function PratinjauLogin() {
  return <Bingkai>
    <Link className="account-back" to="/masuk">← Kembali</Link>
    <h1>Masuk ke JagaKita</h1>
    <p>Untuk pengguna yang sudah memiliki akun.</p>
    <label className="account-field">Alamat email
      <input type="email" placeholder="contoh@email.com" disabled/>
    </label>
    <button className="account-primary" disabled>Masuk</button>
    <p className="account-note">Pratinjau tampilan. Fitur login belum tersedia.</p>
    <Link className="account-secondary" to="/verifikasi">Daftar akun</Link>
  </Bingkai>
}
