import { useSyncExternalStore } from 'react'

// Penyimpanan prototipe per tab. Belum tersambung ke server.
const KUNCI = 'jagakita.keluarga.who.v1'
const pendengar = new Set()
let anggota = []
try {
  const data = JSON.parse(sessionStorage.getItem(KUNCI) || '[]')
  if (Array.isArray(data)) anggota = data
} catch {
  // Penyimpanan mungkin dinonaktifkan oleh browser.
}

function subscribe(fn) {
  pendengar.add(fn)
  return () => pendengar.delete(fn)
}

export function useKeluarga() {
  return useSyncExternalStore(subscribe, () => anggota)
}

export function tambahAnggota(data) {
  const berikutnya = [...anggota, data]
  try {
    sessionStorage.setItem(KUNCI, JSON.stringify(berikutnya))
  } catch {
    return false
  }
  anggota = berikutnya
  pendengar.forEach(fn => fn())
  return true
}

// Simpan seluruh hasil pengisian awal sekaligus. ID yang sama diperbarui.
export function gabungAnggota(daftar) {
  const berdasarkanId = new Map(anggota.map(a => [a.id, a]))
  daftar.forEach(a => berdasarkanId.set(a.id, a))
  const berikutnya = [...berdasarkanId.values()]
  try {
    sessionStorage.setItem(KUNCI, JSON.stringify(berikutnya))
  } catch {
    return false
  }
  anggota = berikutnya
  pendengar.forEach(fn => fn())
  return true
}

export function perbaruiAnggota(id, perubahan) {
  if (!anggota.some(a => a.id === id)) return false
  const berikutnya = anggota.map(a => a.id === id ? { ...a, ...perubahan } : a)
  try {
    sessionStorage.setItem(KUNCI, JSON.stringify(berikutnya))
  } catch {
    return false
  }
  anggota = berikutnya
  pendengar.forEach(fn => fn())
  return true
}

export function tambahUkuran(id, ukuran) {
  if (!anggota.some(a => a.id === id)) return false
  const berikutnya = anggota.map(a => a.id === id
    ? { ...a, ukuran: [...a.ukuran, ukuran].sort((x, y) => x.tanggal.localeCompare(y.tanggal)) }
    : a)
  try {
    sessionStorage.setItem(KUNCI, JSON.stringify(berikutnya))
  } catch {
    return false
  }
  anggota = berikutnya
  pendengar.forEach(fn => fn())
  return true
}
