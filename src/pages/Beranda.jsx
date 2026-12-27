import { Link } from 'react-router-dom'
import { BannerHijau, KotakIkon } from '../components/ui.jsx'
import { fitur } from '../data.js'

export default function Beranda() {
  return (
    <>
      <div className="md:hidden">
        <BannerHijau kecil="Selamat datang 👋" besar="Keluarga Sehat, Bunda!" sub="Pantau kesehatan keluarga setiap hari" />
      </div>
      <h1 className="hidden md:block text-[32px] font-semibold mb-5">Beranda</h1>
      <div className="hidden md:block">
        <BannerHijau kecil="Selamat datang 👋" besar="Keluarga Sehat, Bunda!" sub="Pantau kesehatan keluarga setiap hari" />
      </div>

      <section className="px-6 pt-6 md:px-0 md:pt-0">
        <h2 className="text-lg md:text-xl font-semibold mb-3.5">Fitur Aplikasi</h2>
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-5">
          {fitur.map((f) => (
            <Link
              key={f.nama}
              to={f.ke}
              className="bg-white rounded-kartu shadow-kartu p-4 min-h-32 md:min-h-44 flex flex-col justify-center gap-3 hover:-translate-y-0.5 transition"
            >
              <KotakIkon ikon={f.ikon} warna={f.warna} ukuran="w-[52px] h-[52px] text-2xl" />
              <span className="text-sm font-semibold leading-snug">{f.nama}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
