// src/stores/inventaris.js
// Pusat state management untuk SiInventaris
// Menggunakan Vue 3 Composition API (tanpa Pinia, cukup reactive store)

import { ref, computed, watch } from 'vue'

// ── Singleton store (dibuat sekali, di-share ke semua komponen) ──
const produk = ref([
  { id: 1, kode: 'PRD-001', nama: 'Kopi Arabika 250g',  kategori: 'Makanan',    harga: 45000, stok: 50, deskripsi: 'Kopi arabika premium' },
  { id: 2, kode: 'PRD-002', nama: 'Teh Hijau Celup',    kategori: 'Minuman',    harga: 15000, stok: 8,  deskripsi: 'Teh hijau pilihan' },
  { id: 3, kode: 'PRD-003', nama: 'Pulpen Gel Hitam',   kategori: 'Alat Tulis', harga: 5000,  stok: 5,  deskripsi: 'Pulpen gel halus' },
  { id: 4, kode: 'PRD-004', nama: 'Buku Tulis A5',      kategori: 'Alat Tulis', harga: 8000,  stok: 120,deskripsi: '40 lembar' },
  { id: 5, kode: 'PRD-005', nama: 'Air Mineral 600ml',  kategori: 'Minuman',    harga: 3000,  stok: 3,  deskripsi: 'Air mineral segar' },
])

const riwayat = ref([
  { id: 1, produkId: 1, produkNama: 'Kopi Arabika 250g', tipe: 'in',  jumlah: 20, stokAkhir: 50, keterangan: 'Restock supplier', waktu: '12 Mei 2025, 10:00' },
  { id: 2, produkId: 2, produkNama: 'Teh Hijau Celup',   tipe: 'out', jumlah: 5,  stokAkhir: 8,  keterangan: 'Penjualan toko',   waktu: '12 Mei 2025, 11:30' },
  { id: 3, produkId: 3, produkNama: 'Pulpen Gel Hitam',  tipe: 'out', jumlah: 10, stokAkhir: 5,  keterangan: 'Grosiran',         waktu: '13 Mei 2025, 09:15' },
])

const kategoriList = ref(['Makanan', 'Minuman', 'Alat Tulis', 'Elektronik', 'Pakaian'])

// ── Computed (statistik reaktif) ──
const produkMenipis = computed(() => produk.value.filter(p => p.stok <= 10))
const totalStok     = computed(() => produk.value.reduce((s, p) => s + p.stok, 0))
const totalNilai    = computed(() => produk.value.reduce((s, p) => s + p.stok * p.harga, 0))

const ringkasanKategori = computed(() => {
  const map = {}
  produk.value.forEach(p => {
    if (!map[p.kategori]) map[p.kategori] = { nama: p.kategori, jumlah: 0, stok: 0, menipis: 0 }
    map[p.kategori].jumlah++
    map[p.kategori].stok += p.stok
    if (p.stok <= 10) map[p.kategori].menipis++
  })
  return Object.values(map)
})

// ── watch() — alert stok menipis ──
watch(produkMenipis, (newVal) => {
  if (newVal.length > 0) {
    console.warn('[SiInventaris] ⚠ Stok menipis:', newVal.map(p => `${p.nama} (${p.stok})`).join(', '))
  }
}, { deep: true })

// ── Actions ──
function tambahProduk(data) {
  produk.value.push({ id: Date.now(), ...data })
}

function updateProduk(id, data) {
  const idx = produk.value.findIndex(p => p.id === id)
  if (idx !== -1) produk.value[idx] = { ...produk.value[idx], ...data }
}

function hapusProduk(id) {
  produk.value = produk.value.filter(p => p.id !== id)
}

function mutasiStok(produkId, tipe, jumlah, keterangan = '') {
  const p = produk.value.find(x => x.id === produkId)
  if (!p) return false
  if (tipe === 'out' && jumlah > p.stok) return false

  if (tipe === 'in')  p.stok += jumlah
  else                p.stok -= jumlah

  const now = new Date()
  riwayat.value.push({
    id: Date.now(),
    produkId: p.id,
    produkNama: p.nama,
    tipe,
    jumlah,
    stokAkhir: p.stok,
    keterangan,
    waktu: now.toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  })
  return true
}

function tambahKategori(nama) {
  if (!kategoriList.value.includes(nama)) {
    kategoriList.value.push(nama)
  }
}

// ── Export composable ──
export function useInventaris() {
  return {
    // state
    produk,
    riwayat,
    kategoriList,
    // computed
    produkMenipis,
    totalStok,
    totalNilai,
    ringkasanKategori,
    // actions
    tambahProduk,
    updateProduk,
    hapusProduk,
    mutasiStok,
    tambahKategori,
  }
}