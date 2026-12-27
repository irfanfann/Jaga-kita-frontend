import { useLocation } from 'react-router-dom'
import { Card, JudulHalaman } from '../components/ui.jsx'

// Halaman sementara untuk layar yang belum dibuat. Ganti satu per satu dengan layar asli dari Figma.
export default function Placeholder() {
  const { pathname } = useLocation()
  return (
    <>
      <JudulHalaman judul="Segera hadir" />
      <div className="px-6 md:px-0">
        <Card>
          <p className="text-sm text-teks-redup">
            Layar <code className="bg-latar rounded px-1.5 py-0.5">{pathname}</code> belum dibuat.
          </p>
        </Card>
      </div>
    </>
  )
}
