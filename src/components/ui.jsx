import { useNavigate } from 'react-router-dom'

// Kartu putih dengan sudut membulat. Judul opsional.
export function Card({ judul, className = '', children }) {
  return (
    <section className={`bg-white rounded-kartu shadow-kartu px-5 py-4 ${className}`}>
      {judul && <h2 className="text-base font-semibold mb-3">{judul}</h2>}
      {children}
    </section>
  )
}

const varian = {
  hijau: 'bg-hijau text-white',
  biru: 'bg-biru text-white',
  pink: 'bg-pink text-white',
  garis: 'bg-white text-pink-tua border-[1.5px] border-pink',
}

export function Button({ warna = 'hijau', className = '', ...props }) {
  return (
    <button
      className={`w-full rounded-full py-3.5 text-[15px] font-semibold cursor-pointer transition active:scale-[0.98] ${varian[warna]} ${className}`}
      {...props}
    />
  )
}

export function Field({ label, akhiran, ...props }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-teks-redup mb-1.5">{label}</span>
      <div className="flex items-center rounded-isian bg-isian px-4 focus-within:ring-2 focus-within:ring-biru/50">
        <input className="flex-1 min-w-0 bg-transparent py-3 text-sm outline-none" {...props} />
        {akhiran && <span className="text-sm text-teks-redup pl-2">{akhiran}</span>}
      </div>
    </label>
  )
}

// Tombol pilihan kecil (filter, tab, jenis kelamin).
export function Chip({ aktif, warna = 'bg-pink', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`rounded-full px-4 py-1.5 text-[13px] font-semibold cursor-pointer border ${
        aktif ? `${warna} text-white border-transparent` : 'bg-white text-teks-redup border-black/10'
      } ${className}`}
      {...props}
    />
  )
}

// Baris dengan penanda warna di kiri (dipakai di riwayat, jadwal, notifikasi).
export function Baris({ judul, ket, warna, label }) {
  return (
    <div className="flex items-center gap-3 py-1">
      <span className={`w-1.5 h-10 rounded-full ${warna}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate">{judul}</p>
        <p className="text-xs text-teks-redup truncate">{ket}</p>
      </div>
      {label && <span className="text-[11px] font-medium text-teks-redup">{label}</span>}
    </div>
  )
}

// Kotak ikon berwarna (emoji dulu; ganti dengan ikon asli dari Magnific kalau sudah ada).
export function KotakIkon({ ikon, warna, ukuran = 'w-10 h-10 text-lg' }) {
  return (
    <span className={`${ukuran} ${warna} rounded-xl grid place-items-center shrink-0`}>
      {ikon}
    </span>
  )
}

// Judul halaman. Di mobile ada tombol kembali, di desktop judul besar saja.
export function JudulHalaman({ judul, kembali = true }) {
  const navigate = useNavigate()
  return (
    <header className="flex items-center gap-3 px-6 pt-14 pb-4 md:px-0 md:pt-0 md:pb-6">
      {kembali && (
        <button
          onClick={() => navigate(-1)}
          aria-label="Kembali"
          className="text-xl cursor-pointer md:hidden"
        >
          ←
        </button>
      )}
      <h1 className="text-lg font-semibold md:text-[32px]">{judul}</h1>
    </header>
  )
}

// Banner hijau: di mobile menempel ke atas dengan sudut bawah membulat, di desktop jadi kartu.
export function BannerHijau({ kecil, besar, sub, kanan }) {
  return (
    <div className="bg-hijau text-white px-6 pt-16 pb-8 rounded-b-[32px] md:rounded-3xl md:pt-6 md:pb-6 md:px-8 md:mb-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium">{kecil}</p>
          <p className="text-2xl md:text-[28px] font-bold mt-2">{besar}</p>
          <p className="text-[13px] md:text-sm mt-2">{sub}</p>
        </div>
        {kanan}
      </div>
    </div>
  )
}
