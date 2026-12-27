import { Baris, Button, Card, JudulHalaman } from '../components/ui.jsx'
import { catatan, notifikasi } from '../data.js'

// Dua halaman ini bentuknya sama: kumpulan kartu bergrup berisi baris.
function DaftarBergrup({ judul, grup, judulKey, tombol }) {
  return (
    <>
      <JudulHalaman judul={judul} />
      <div className="px-6 md:px-0 grid gap-3.5 md:grid-cols-2 md:gap-6 md:items-start">
        {grup.map((g) => (
          <Card key={g[judulKey]} judul={g[judulKey]}>
            {g.isi.map((b) => (
              <Baris key={b.judul} {...b} />
            ))}
          </Card>
        ))}
        {tombol && <Button warna="pink" className="md:col-span-2 md:max-w-sm">{tombol}</Button>}
      </div>
    </>
  )
}

export function SemuaCatatan() {
  return <DaftarBergrup judul="Semua Catatan" grup={catatan} judulKey="bulan" tombol="+ Tambah Catatan" />
}

export function Notifikasi() {
  return <DaftarBergrup judul="Notifikasi" grup={notifikasi} judulKey="judul" />
}
