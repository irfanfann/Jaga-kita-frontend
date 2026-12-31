import { useState } from 'react'
import { Button, Card, Field, JudulHalaman } from '../components/ui.jsx'
import { rupiah } from '../utils.js'
import { tanggalLokal, useSesi } from '../lib/useSesi.js'

export function Tabungan() {
  const [catatan, setCatatan] = useSesi('jagakita.keuangan.v1', [])
  const [tanggal, setTanggal] = useState(tanggalLokal)
  const [masuk, setMasuk] = useState('')
  const [keluar, setKeluar] = useState('')
  const [keterangan, setKeterangan] = useState('')
  const [pesan, setPesan] = useState('')
  const totalMasuk = catatan.reduce((n, x) => n + x.masuk, 0)
  const totalKeluar = catatan.reduce((n, x) => n + x.keluar, 0)

  function simpan(e) {
    e.preventDefault()
    const m = Number(masuk) || 0, k = Number(keluar) || 0
    if (!tanggal || !Number.isFinite(m) || !Number.isFinite(k) || m < 0 || k < 0 || m + k <= 0) {
      setPesan('Isi tanggal dan minimal satu nominal lebih dari nol.')
      return
    }
    setCatatan(old => [{ tanggal, masuk: m, keluar: k, keterangan: keterangan.trim() }, ...old])
    setMasuk(''); setKeluar(''); setKeterangan(''); setPesan('Catatan ditambahkan.')
  }

  return <>
    <JudulHalaman judul="Tabungan & Keuangan" />
    <div className="px-6 md:px-0 grid gap-4 md:grid-cols-2 md:items-start">
      <div className="grid gap-4">
        <div className="bg-hijau text-white rounded-kartu p-5">
          <p className="text-sm">Saldo dari catatan</p>
          <p className="text-[32px] font-bold">{rupiah(totalMasuk - totalKeluar)}</p>
          <p className="text-sm">Masuk {rupiah(totalMasuk)} · Keluar {rupiah(totalKeluar)}</p>
        </div>
        <Card judul="Riwayat keuangan">
          {!catatan.length && <p className="text-sm text-teks-redup">Belum ada catatan.</p>}
          {catatan.map((x, i) => <div key={i} className="py-3 border-b border-black/10 text-sm">
            <strong>{x.keterangan || x.tanggal}</strong>
            <p className="text-teks-redup">{x.tanggal}</p>
            <p>Masuk {rupiah(x.masuk)} · Keluar {rupiah(x.keluar)}</p>
          </div>)}
        </Card>
      </div>
      <Card judul="Catat pemasukan dan pengeluaran">
        <form className="grid gap-3.5" onSubmit={simpan}>
          <Field label="Tanggal" type="date" value={tanggal} onChange={e => setTanggal(e.target.value)} required/>
          <Field label="Pemasukan" type="number" min="0" step="1" akhiran="Rp" value={masuk} onChange={e => setMasuk(e.target.value)} placeholder="0"/>
          <Field label="Pengeluaran" type="number" min="0" step="1" akhiran="Rp" value={keluar} onChange={e => setKeluar(e.target.value)} placeholder="0"/>
          <Field label="Keterangan (opsional)" value={keterangan} onChange={e => setKeterangan(e.target.value)}/>
          <Button warna="hijau" type="submit">Simpan catatan</Button>
          {pesan && <p role="status" className="text-sm">{pesan}</p>}
          <p className="text-xs text-teks-redup">Catatan prototipe tersimpan selama sesi tab browser.</p>
        </form>
      </Card>
    </div>
  </>
}

export function CatatKeuangan() { return <Tabungan/> }
