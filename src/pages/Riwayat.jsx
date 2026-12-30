import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, Chip, JudulHalaman } from '../components/ui.jsx'
import { useKeluarga } from '../lib/keluargaStore.js'

function Grafik({ ukuran, metrik }) {
  const nilai = ukuran.map(u => Number(u[metrik]))
  if (!nilai.length) return <p>Belum ada pengukuran.</p>
  const min = Math.min(...nilai) - 1, max = Math.max(...nilai) + 1
  const titik = nilai.map((v, i) => ({
    x: nilai.length === 1 ? 170 : 38 + i * 260 / (nilai.length - 1),
    y: 145 - (v - min) * 120 / (max - min),
    v,
  }))
  return <svg viewBox="0 0 320 175" className="w-full" role="img" aria-label="Grafik pengukuran">
    {[0, 1, 2, 3].map(i => {
      const y = 25 + i * 40
      return <g key={i}><line x1="38" x2="300" y1={y} y2={y} stroke="#ddd"/>
        <text x="33" y={y + 4} textAnchor="end" fontSize="10" fill="#666">{(max - i * (max - min) / 3).toFixed(1)}</text></g>
    })}
    <polyline points={titik.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#789bdd" strokeWidth="3"/>
    {titik.map((p, i) => <g key={i}><circle cx={p.x} cy={p.y} r="4" fill="#789bdd"/>
      <title>{ukuran[i].tanggal}: {p.v}</title></g>)}
  </svg>
}

export default function Riwayat() {
  const keluarga = useKeluarga()
  const [id, setId] = useState('')
  const [metrik, setMetrik] = useState('berat')
  const a = keluarga.find(x => x.id === id) || keluarga[0]
  const ukuran = [...(a?.ukuran || [])].sort((x, y) => x.tanggal.localeCompare(y.tanggal))
  return <>
    <JudulHalaman judul="Riwayat Kesehatan" kembali={false}/>
    <div className="px-6 md:px-0 grid gap-4">
      {!a ? <Card judul="Belum ada data"><Link to="/anggota/tambah">Tambah anggota keluarga</Link></Card> : <>
        <div className="flex flex-wrap gap-2">{keluarga.map(x =>
          <Chip key={x.id} aktif={a.id === x.id} onClick={() => setId(x.id)}>{x.nama}</Chip>)}</div>
        <div className="grid gap-4 md:grid-cols-[2fr_1fr] md:items-start">
          <Card judul={`Grafik ${a.nama}`}>
            <div className="flex gap-2 mb-3">
              <Chip aktif={metrik === 'berat'} onClick={() => setMetrik('berat')}>Berat (kg)</Chip>
              <Chip aktif={metrik === 'tinggi'} onClick={() => setMetrik('tinggi')}>Tinggi (cm)</Chip>
            </div>
            <Grafik ukuran={ukuran} metrik={metrik}/>
          </Card>
          <Card judul="Catatan pengukuran">
            {[...ukuran].reverse().map((u, i) => <p className="py-2" key={i}>{u.tanggal} · {u.berat} kg · {u.tinggi} cm</p>)}
            <Link className="text-biru" to={`/anggota/${a.id}`}>Detail anggota</Link>
          </Card>
        </div>
      </>}
    </div>
  </>
}
