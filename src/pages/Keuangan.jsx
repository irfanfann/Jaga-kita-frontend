import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card, Chip, Field, JudulHalaman } from '../components/ui.jsx'
import { rupiah } from '../utils.js'

// Data contoh. Ganti dengan data dari backend.
const bulan = [
  { nama: 'Bulan ke-1', tag: 'Data awal', masuk: 5000000, keluar: 3000000 },
  { nama: 'Bulan ke-2', tag: 'Surplus +Rp 2.000.000', masuk: 5000000, keluar: 1000000 },
]
const totalTabungan = bulan.reduce((t, b) => t + b.masuk - b.keluar, 0)

export function Tabungan() {
  const [periode, setPeriode] = useState('Bulan')
  return (
    <>
      <JudulHalaman judul="Tabungan Keluarga" />
      <div className="px-6 md:px-0 grid gap-3.5 md:grid-cols-2 md:gap-6 md:items-start">
        <div className="grid gap-3.5">
          <div className="bg-hijau text-white rounded-kartu p-5">
            <p className="text-[13px]">Tabungan tersimpan</p>
            <p className="text-[32px] font-bold leading-tight mt-1">{rupiah(totalTabungan)}</p>
            <p className="text-[13px] mt-2">
              {bulan.map((b) => rupiah(b.masuk - b.keluar)).join(' + ')}
            </p>
          </div>
          <div className="flex gap-2">
            {['Hari', 'Minggu', 'Bulan', 'Tahun'].map((p) => (
              <Chip key={p} aktif={periode === p} warna="bg-hijau" onClick={() => setPeriode(p)}>{p}</Chip>
            ))}
          </div>
          <Link to="/catat-keuangan">
            <Button warna="pink" type="button">+ Catat Bulan ke-3</Button>
          </Link>
        </div>

        <div className="grid gap-3.5">
          {bulan.map((b) => (
            <Card key={b.nama}>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-semibold">{b.nama}</h2>
                <span className="text-xs bg-biru/15 text-biru rounded-full px-3 py-0.5 font-medium">{b.tag}</span>
              </div>
              <div className="grid gap-1 text-[13px]">
                <div className="flex justify-between"><span className="text-teks-redup">Pemasukan</span><span className="font-medium">{rupiah(b.masuk)}</span></div>
                <div className="flex justify-between"><span className="text-teks-redup">Pengeluaran</span><span className="font-medium text-pink-tua">− {rupiah(b.keluar)}</span></div>
                <div className="flex justify-between border-t border-black/10 pt-2 mt-1">
                  <span className="font-medium">Sisa (tabungan)</span>
                  <span className="text-base font-semibold text-hijau">{rupiah(b.masuk - b.keluar)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}

export function CatatKeuangan() {
  const navigate = useNavigate()
  const [masuk, setMasuk] = useState('5000000')
  const [keluar, setKeluar] = useState('6000000')
  const selisih = (Number(masuk) || 0) - (Number(keluar) || 0)
  const total = totalTabungan + selisih

  return (
    <>
      <JudulHalaman judul="Catat Keuangan" />
      <div className="px-6 md:px-0 grid gap-3.5 md:grid-cols-2 md:gap-6 md:items-start">
        <Card judul="Catat keuangan Bulan ke-3" className="grid gap-3.5">
          <Field label="Periode" value="Bulan ke-3" readOnly />
          <Field label="Pemasukan" inputMode="numeric" akhiran="Rp" value={masuk} onChange={(e) => setMasuk(e.target.value.replace(/\D/g, ''))} />
          <Field label="Pengeluaran" inputMode="numeric" akhiran="Rp" value={keluar} onChange={(e) => setKeluar(e.target.value.replace(/\D/g, ''))} />
        </Card>

        <div className="grid gap-3.5">
          <Card judul="Hasil perhitungan" className={selisih < 0 ? '!bg-pink/15' : '!bg-hijau/15'}>
            <p className="text-[15px] text-teks-redup">{rupiah(Number(masuk) || 0)} − {rupiah(Number(keluar) || 0)}</p>
            <p className={`text-[28px] font-bold mt-1 ${selisih < 0 ? 'text-pink-tua' : 'text-hijau'}`}>= {rupiah(selisih)}</p>
            <span className={`inline-block text-xs font-medium rounded-full px-3 py-0.5 mt-2 ${selisih < 0 ? 'bg-pink/30 text-pink-tua' : 'bg-hijau/30 text-teks'}`}>
              {selisih < 0 ? `Defisit ${rupiah(selisih)}` : `Surplus +${rupiah(selisih)}`}
            </span>
            <p className="text-[13px] text-teks-redup mt-3">
              Total tabungan: {rupiah(totalTabungan)} {selisih < 0 ? '−' : '+'} {rupiah(Math.abs(selisih))} = <b>{rupiah(total)}</b>
            </p>
          </Card>
          {/* TODO: kirim ke backend. */}
          <Button warna="hijau" type="button" onClick={() => navigate('/tabungan')}>Simpan</Button>
        </div>
      </div>
    </>
  )
}
