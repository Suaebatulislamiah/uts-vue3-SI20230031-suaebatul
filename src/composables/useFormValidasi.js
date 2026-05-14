// src/composables/useFormValidasi.js
// Validasi form produk — bisa dipakai ulang di mana saja

import { ref } from 'vue'

export function useFormValidasi(produkList) {
  const err = ref({})

  function validasiProduk(form, editId = null) {
    const e = {}
    if (!form.kode?.trim())   e.kode     = 'Kode produk wajib diisi'
    if (!form.nama?.trim())   e.nama     = 'Nama produk wajib diisi'

    const kat = form.kategori === '__new__' ? form._kategoriBaruInput?.trim() : form.kategori
    if (!kat)                  e.kategori = 'Kategori wajib dipilih'
    if (!form.harga || form.harga <= 0) e.harga = 'Harga harus lebih dari 0'
    if (editId === null && (form.stok === undefined || form.stok < 0)) e.stok = 'Stok tidak boleh negatif'

    // Cek duplikat kode
    const exists = produkList.value.find(p => p.kode === form.kode && p.id !== editId)
    if (exists) e.kode = 'Kode produk sudah digunakan'

    err.value = e
    return Object.keys(e).length === 0
  }

  function validasiMutasi(form, stokSaatIni, tipe) {
    const e = {}
    if (!form.jumlah || form.jumlah <= 0) {
      e.mutJumlah = 'Jumlah harus lebih dari 0'
    } else if (tipe === 'out' && form.jumlah > stokSaatIni) {
      e.mutJumlah = `Stok tidak cukup (tersedia: ${stokSaatIni})`
    }
    err.value = e
    return Object.keys(e).length === 0
  }

  function resetErr() {
    err.value = {}
  }

  return { err, validasiProduk, validasiMutasi, resetErr }
}