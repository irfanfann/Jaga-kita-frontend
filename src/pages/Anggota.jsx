import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Baris, Button, Card, Field, JudulHalaman, KotakIkon } from '../components/ui.jsx'
import { anggota, jadwal } from '../data.js'

export function TambahAnggota() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ nama: '', hubungan: '', lahir: '', kelamin: '', berat: '', tinggi: '', darah: '' })
  const ubah = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const simpan = (e) => {
    e.preventDefault()
    // TODO: kirim `form` ke backend, lalu kembali ke profil.
    navigate('/profil')
  }

  return (
    <form onSubmit={simpan}>
      <JudulHalaman judul="Tambah Anggota" />
      <div className="px-6 md:px-0 grid gap-3.5 md:grid-cols-2 md:gap-6 md:items-start">
        <Card judul="Data Anggota" className="grid gap-3.5">
          <Field label="Nama lengkap" placeholder="Contoh: Aisyah" value={form.nama} onChange={ubah('nama')} required />
          <Field label="Hubungan" placeholder="Anak" value={form.hubungan} onChange={ubah('hubungan')} />
          <Field label="Tanggal lahir" type="date" value={form.lahir} onChange={ubah('lahir')} />
          <Field label="Jenis kelamin" placeholder="Perempuan" value={form.kelamin} onChange={ubah('kelamin')} />
        </Card>
        <div className="grid gap-3.5">
          <Card judul="Data Kesehatan" className="grid gap-3.5">
            <Field label="Berat badan (kg)" inputMode="decimal" placeholder="0" value={form.berat} onChange={ubah('berat')} />
            <Field label="Tinggi badan (cm)" inputMode="decimal" placeholder="0" value={form.tinggi} onChange={ubah('tinggi')} />
            <Field label="Golongan darah" placeholder="Pilih" value={form.darah} onChange={ubah('darah')} />
          </Card>
          <Button warna="biru" type="submit">Simpan Anggota</Button>
        </div>
      </div>
    </form>
  )
}

export function DetailAnggota() {
  const { id } = useParams()
  const a = anggota.find((x) => x.id === id)
  if (!a) return <JudulHalaman judul="Anggota tidak ditemukan" />

  return (
    <>
      <JudulHalaman judul="Detail Anggota" />
      <div className="px-6 md:px-0 grid gap-3.5 md:grid-cols-2 md:gap-6 md:items-start">
        <div className="grid gap-3.5">
          <Card className="flex flex-col items-center gap-1 py-6">
            <KotakIkon ikon={a.ikon} warna={a.warna} ukuran="w-20 h-20 text-4xl rounded-full" />
            <p className="text-xl font-bold mt-2">{a.nama}</p>
            <p className="text-[13px] text-teks-redup">{a.peran}</p>
          </Card>
          <Card judul="Ukuran Terakhir">
            <Baris judul={a.berat} ket="Berat badan" warna="bg-biru" />
            <Baris judul={a.tinggi} ket="Tinggi badan" warna="bg-pink" />
          </Card>
        </div>
        <div className="grid gap-3.5">
          <Card judul="Jadwal Berikutnya">
            {jadwal.map((j) => (
              <Baris key={j.judul} {...j} judul={j.judul} ket={j.ket} warna={j.warna} />
            ))}
          </Card>
          <Link to="/riwayat/catatan">
            <Button warna="hijau" type="button">Lihat Riwayat</Button>
          </Link>
        </div>
      </div>
    </>
  )
}
