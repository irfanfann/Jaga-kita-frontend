import { useNavigate } from 'react-router-dom'

// Kerangka untuk layar alur masuk (tanpa menu).
// Mobile: lingkaran dekorasi kecil di pojok. Desktop: panel kiri dengan lingkaran besar, form di kanan.
export default function AuthLayout({ judul, sub, kembali = true, children }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-white relative overflow-hidden md:grid md:grid-cols-2">
      <div className="md:hidden pointer-events-none">
        <span className="absolute -top-14 -left-14 w-40 h-40 rounded-full bg-pink" />
        <span className="absolute top-24 -right-6 w-14 h-14 rounded-full bg-biru" />
        <span className="absolute -bottom-24 -right-16 w-60 h-60 rounded-full bg-hijau" />
      </div>

      <div className="hidden md:block relative overflow-hidden">
        <span className="absolute -top-44 -left-44 w-[420px] h-[420px] rounded-full bg-pink" />
        <span className="absolute top-10 right-32 w-36 h-36 rounded-full bg-biru" />
        <span className="absolute top-40 right-52 w-16 h-16 rounded-full bg-pink" />
        <span className="absolute bottom-16 left-14 w-28 h-28 rounded-full bg-biru" />
        <span className="absolute -bottom-52 left-52 w-[560px] h-[560px] rounded-full bg-hijau" />
        <div className="absolute inset-0 grid place-items-center text-[160px]" aria-hidden="true">🏠</div>
      </div>

      <div className="relative z-10 px-6 pt-16 pb-28 md:py-16 md:flex md:items-center md:justify-center">
        <div className="w-full max-w-[480px] mx-auto">
          {kembali && (
            <button
              onClick={() => navigate(-1)}
              className="text-sm font-medium text-teks-redup cursor-pointer mb-8"
            >
              ← Kembali
            </button>
          )}
          {judul && <h1 className="text-2xl md:text-[34px] font-semibold leading-tight">{judul}</h1>}
          {sub && <p className="text-sm md:text-base text-teks-redup mt-3">{sub}</p>}
          <div className="mt-8 grid gap-4">{children}</div>
        </div>
      </div>
    </div>
  )
}
