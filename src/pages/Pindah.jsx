import { Link } from 'react-router-dom'
import { Button, Card, JudulHalaman } from '../components/ui.jsx'
import gambarRumah from '../assets/rumah-transparan.png'

export default function Pindah() {
  return (
    <>
      <JudulHalaman judul="Pindah Sekarang?" />
      <div className="px-6 md:px-0 grid gap-6 md:grid-cols-2 md:gap-10 md:items-center">
        <div className="flex justify-center py-6">
          <img src={gambarRumah} alt="Ilustrasi rumah" className="w-36 md:w-52 h-auto object-contain" />
        </div>
        <div className="grid gap-4">
          <h2 className="text-2xl font-semibold leading-snug">Tenang, data kesehatan anak tetap terhubung</h2>
          <p className="text-sm text-teks-redup">Pindah tempat tinggal tidak harus kehilangan riwayat kesehatan.</p>

          <Card className="!bg-pink/15 grid gap-3">
            <div>
              <p className="text-xs text-teks-redup">Posyandu Asal</p>
              <p className="text-base font-semibold">Posyandu Jatijajar - Tapos</p>
            </div>
            <div className="flex items-center justify-between border-t border-black/10 pt-3">
              <div>
                <p className="text-xs text-teks-redup">Posyandu Tujuan</p>
                <p className="text-base font-semibold">Pilih Posyandu Baru</p>
              </div>
              <span className="text-xl text-teks-redup">→</span>
            </div>
          </Card>

          <div className="rounded-kartu bg-hijau/20 px-5 py-3.5 text-sm flex items-center gap-3">
            <span className="text-xl">🔒</span>
            Ringkasan data akan dikirim melalui tautan aman
          </div>

          <Button warna="hijau" type="button">Pindahkan Data</Button>
          <Link to="/beranda" className="text-center text-sm font-semibold text-hijau">Nanti Dulu</Link>
        </div>
      </div>
    </>
  )
}
