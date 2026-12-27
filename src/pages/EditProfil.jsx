import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Field, JudulHalaman } from '../components/ui.jsx'

export default function EditProfil() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    nama: 'Bunda',
    hp: '',
    alamat: 'Tapos, Depok',
    posyandu: 'Posyandu Jatijajar - Tapos',
  })
  const ubah = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        // TODO: kirim `form` ke backend.
        navigate('/profil')
      }}
    >
      <JudulHalaman judul="Edit Profil" />
      <div className="px-6 md:px-0 grid gap-3.5 md:grid-cols-2 md:gap-6 md:items-start">
        <Card className="flex flex-col items-center gap-2 py-6">
          <span className="w-20 h-20 rounded-full bg-pink/30 grid place-items-center text-4xl">👩</span>
          <button type="button" className="text-[13px] font-semibold text-teks-redup cursor-pointer">
            Ubah foto
          </button>
        </Card>
        <div className="grid gap-3.5">
          <Card judul="Informasi Akun" className="grid gap-3.5">
            <Field label="Nama" value={form.nama} onChange={ubah('nama')} />
            <Field label="Nomor HP" type="tel" placeholder="08xx-xxxx-xxxx" value={form.hp} onChange={ubah('hp')} />
            <Field label="Alamat" value={form.alamat} onChange={ubah('alamat')} />
            <Field label="Posyandu" value={form.posyandu} onChange={ubah('posyandu')} />
          </Card>
          <Button warna="hijau" type="submit">Simpan Perubahan</Button>
        </div>
      </div>
    </form>
  )
}
