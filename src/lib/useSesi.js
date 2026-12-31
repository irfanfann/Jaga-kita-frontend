import { useEffect, useState } from 'react'

// Penyimpanan prototipe untuk tab browser yang sedang digunakan.
export function useSesi(kunci, awal) {
  const [nilai, setNilai] = useState(() => {
    try {
      const tersimpan = sessionStorage.getItem(kunci)
      return tersimpan ? JSON.parse(tersimpan) : awal
    } catch {
      return awal
    }
  })
  useEffect(() => {
    try { sessionStorage.setItem(kunci, JSON.stringify(nilai)) } catch { /* sesi tidak tersedia */ }
  }, [kunci, nilai])
  return [nilai, setNilai]
}

export function tanggalLokal() {
  const d = new Date()
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}
