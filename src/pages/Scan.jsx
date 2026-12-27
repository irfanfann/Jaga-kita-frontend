import { Link } from 'react-router-dom'
import { Button, Card, JudulHalaman } from '../components/ui.jsx'

// Kotak foto sementara. Ganti dengan <img> atau hasil kamera kalau sudah ada.
function FotoMakanan({ children, className = '' }) {
  return (
    <div className={`relative rounded-[28px] bg-[#2b2b2b] grid place-items-center overflow-hidden ${className}`}>
      <span className="text-[88px]" aria-hidden="true">🍜</span>
      {children}
    </div>
  )
}

export function Scan() {
  return (
    <>
      <JudulHalaman judul="Scan Piring" />
      <div className="px-6 md:px-0 grid gap-5 md:grid-cols-2 md:gap-8 md:items-center">
        <FotoMakanan className="aspect-square md:aspect-[4/3]">
          <span className="absolute inset-6 rounded-3xl border-2 border-white/60" />
        </FotoMakanan>
        <div className="grid gap-3">
          <h2 className="text-lg md:text-2xl font-semibold">Arahkan kamera ke foto makanan atau kemasan</h2>
          <p className="text-sm text-teks-redup">
            Kami akan menghitung kandungan gizi dan menyesuaikannya dengan kebutuhan harian keluarga.
          </p>
          {/* TODO: sambungkan ke kamera (navigator.mediaDevices.getUserMedia) atau input file. */}
          <Link to="/scan/hasil">
            <Button warna="hijau" type="button">Ambil Foto</Button>
          </Link>
          <Button warna="garis" type="button">Atau cari manual</Button>
        </div>
      </div>
    </>
  )
}

const gizi = [
  { nama: 'Karbohidrat', nilai: '60 gr', warna: 'bg-pink' },
  { nama: 'Protein', nilai: '10 gr', warna: 'bg-biru' },
  { nama: 'Lemak', nilai: '18 gr', warna: 'bg-hijau' },
]

export function HasilScan() {
  return (
    <>
      <JudulHalaman judul="Hasil Scan" />
      <div className="px-6 md:px-0 grid gap-4 md:grid-cols-2 md:gap-8 md:items-start">
        <FotoMakanan className="aspect-[4/3]">
          <span className="absolute bottom-4 right-4 bg-white rounded-full px-4 py-1 text-xl font-bold">540 kkal</span>
        </FotoMakanan>
        <div className="grid gap-3.5">
          <Card>
            <h2 className="text-base font-semibold mb-3">
              Kandungan Gizi <span className="text-[13px] font-normal text-teks-redup">(estimasi)</span>
            </h2>
            <div className="grid grid-cols-3 gap-2 text-center">
              {gizi.map((g) => (
                <div key={g.nama}>
                  <span className={`block w-2 h-2 rounded-full mx-auto mb-1 ${g.warna}`} />
                  <p className="text-xs text-teks-redup">{g.nama}</p>
                  <p className="text-base font-semibold">{g.nilai}</p>
                </div>
              ))}
            </div>
          </Card>
          <div className="rounded-kartu bg-hijau/20 px-5 py-3.5">
            <p className="text-base font-semibold">✓ Sudah sesuai!</p>
            <p className="text-[13px] text-teks-redup">Kandungan gizi sudah memenuhi kebutuhan harian anak</p>
          </div>
          <Card judul="Saran Tambahan" className="!bg-pink/15">
            <p className="text-base font-semibold">🍎 Tambahkan Buah</p>
            <p className="text-[13px] text-teks-redup">Untuk memenuhi kebutuhan serat.</p>
          </Card>
          <Link to="/riwayat">
            <Button warna="pink" type="button">Simpan ke Riwayat</Button>
          </Link>
        </div>
      </div>
    </>
  )
}
