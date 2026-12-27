// Format angka ke rupiah: 6000000 -> "Rp 6.000.000", -1000000 -> "− Rp 1.000.000"
export const rupiah = (n) => `${n < 0 ? '− ' : ''}Rp ${Math.abs(n).toLocaleString('id-ID')}`
