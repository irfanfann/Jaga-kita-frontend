import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { PilihanAkun, PratinjauLogin } from './pages/PilihanAkun.jsx'
import Beranda from './pages/Beranda.jsx'
import MenuMakan from './pages/MenuMakan.jsx'
import Profil from './pages/Profil.jsx'
import EditProfil from './pages/EditProfil.jsx'
import { DetailAnggota, TambahAnggota } from './pages/Anggota.jsx'
import { Notifikasi, SemuaCatatan } from './pages/Catatan.jsx'
import { DataAnak, DataIbuHamil, JumlahAnggota, PilihAnggota, Selesai, Verifikasi } from './pages/Masuk.jsx'
import { HasilScan, Scan } from './pages/Scan.jsx'
import Pindah from './pages/Pindah.jsx'
import Edukasi from './pages/Edukasi.jsx'
import Riwayat from './pages/Riwayat.jsx'
import { PengingatMinum } from './pages/Air.jsx'
import { Tabungan } from './pages/Keuangan.jsx'
import Placeholder from './pages/Placeholder.jsx'

// Daftar layar. Tambahkan <Route> baru di sini setiap selesai membuat satu halaman.
export default function App() {
  return (
    <Routes>
      {/* Alur masuk: tanpa sidebar / bottom nav */}
      <Route path="/" element={<PilihanAkun />} />
      <Route path="masuk" element={<PilihanAkun />} />
      <Route path="login" element={<PratinjauLogin />} />
      <Route path="verifikasi" element={<Verifikasi />} />
      <Route path="jumlah-anggota" element={<JumlahAnggota />} />
      <Route path="pilih-anggota" element={<PilihAnggota />} />
      <Route path="data-anak" element={<DataAnak />} />
      <Route path="data-ibu-hamil" element={<DataIbuHamil />} />
      <Route path="selesai" element={<Selesai />} />

      {/* Aplikasi utama: dengan menu */}
      <Route element={<Layout />}>
        <Route path="beranda" element={<Beranda />} />
        <Route path="scan" element={<Scan />} />
        <Route path="menu-makan" element={<MenuMakan />} />
        <Route path="scan/hasil" element={<HasilScan />} />
        <Route path="pindah" element={<Pindah />} />
        <Route path="edukasi" element={<Edukasi />} />
        <Route path="riwayat" element={<Riwayat />} />
        <Route path="riwayat/catatan" element={<SemuaCatatan />} />
        <Route path="air-minum" element={<Navigate to="/pengingat-minum" replace />} />
        <Route path="pengingat-minum" element={<PengingatMinum />} />
        <Route path="tabungan" element={<Tabungan />} />
        <Route path="catat-keuangan" element={<Navigate to="/tabungan" replace />} />
        <Route path="notifikasi" element={<Notifikasi />} />
        <Route path="profil" element={<Profil />} />
        <Route path="profil/edit" element={<EditProfil />} />
        <Route path="anggota/tambah" element={<TambahAnggota />} />
        <Route path="anggota/:id" element={<DetailAnggota />} />
        <Route path="*" element={<Placeholder />} />
      </Route>
    </Routes>
  )
}
