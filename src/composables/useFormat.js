// src/composables/useFormat.js
// Helper formatting yang bisa dipakai di semua komponen

export function useFormat() {
  function formatRupiah(n) {
    return 'Rp ' + Number(n).toLocaleString('id-ID')
  }

  function statusStok(stok) {
    if (stok === 0)    return { label: 'Habis',    kelas: 'badge-red' }
    if (stok <= 10)    return { label: 'Menipis',  kelas: 'badge-yellow' }
    return               { label: 'Tersedia', kelas: 'badge-green' }
  }

  return { formatRupiah, statusStok }
}