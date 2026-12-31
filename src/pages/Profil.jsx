import { Link } from 'react-router-dom'
import { BannerHijau, Button, Card, KotakIkon } from '../components/ui.jsx'
import { useKeluarga } from '../lib/keluargaStore.js'

const pengaturan = [
  { nama: 'Edit Profil', ikon: '✏️', warna: 'bg-pink', ke: '/profil/edit' },
  { nama: 'Notifikasi & Pengingat', ikon: '⏰', warna: 'bg-biru', ke: '/notifikasi' },
  { nama: 'Keamanan Akun', ikon: '🔒', warna: 'bg-hijau', ke: '/profil' },
  { nama: 'Bantuan', ikon: '❓', warna: 'bg-biru', ke: '/profil' },
]

function BarisMenu({ ke, ikon, warna, judul, sub }) {
  return (
    <Link to={ke} className="flex items-center gap-3.5 py-1.5">
      <KotakIkon ikon={ikon} warna={warna} />
      <div className="flex-1">
        <p className="text-sm font-semibold">{judul}</p>
        {sub && <p className="text-xs text-teks-redup">{sub}</p>}
      </div>
      <span className="text-teks-redup text-xl">›</span>
    </Link>
  )
}

export default function Profil() {
  const anggota = useKeluarga()
  const ibu = anggota.find(a => a.peran === 'Ibu hamil') || anggota.find(a => a.peran === 'Ibu')
  return (
    <>
      <h1 className="hidden md:block text-[32px] font-semibold mb-5">Profil</h1>
      <BannerHijau
        kecil="Profil Saya"
        besar={ibu?.nama || 'Keluarga'}
        sub="Kelola akun dan data keluarga"
        kanan={<span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white grid place-items-center text-3xl">👩</span>}
      />

      <div className="px-6 pt-4 md:px-0 md:pt-0 grid gap-3 md:grid-cols-2 md:gap-6 md:items-start">
        <Card judul="Anggota Keluarga">
          {!anggota.length && <p className="text-sm text-teks-redup">Belum ada anggota yang dicatat.</p>}
          {anggota.map((a) => (
            <BarisMenu key={a.id} ke={`/anggota/${a.id}`} ikon={a.peran === 'Anak' ? '🧒' : a.peran === 'Ayah' ? '👨' : '👩'} warna={a.peran === 'Anak' ? 'bg-biru' : 'bg-pink'} judul={a.nama} sub={a.peran} />
          ))}
          <Link to="/anggota/tambah" className="block text-center text-sm font-semibold text-biru pt-3">
            + Tambah anggota
          </Link>
        </Card>

        <div className="grid gap-3 md:gap-4">
          <Card judul="Pengaturan">
            {pengaturan.map((p) => (
              <BarisMenu key={p.nama} ke={p.ke} ikon={p.ikon} warna={p.warna} judul={p.nama} />
            ))}
          </Card>
          <Button warna="garis">Keluar</Button>
        </div>
      </div>
    </>
  )
}
