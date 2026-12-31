const KUNCI = 'jagakita.draft.keluarga.v1'

export function muatDraft() {
  try {
    const data = JSON.parse(sessionStorage.getItem(KUNCI) || '[]')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export function simpanDraft(daftar) {
  try {
    sessionStorage.setItem(KUNCI, JSON.stringify(daftar))
    return true
  } catch {
    return false
  }
}

export function hapusDraft() {
  try { sessionStorage.removeItem(KUNCI) } catch { /* penyimpanan tidak tersedia */ }
}
