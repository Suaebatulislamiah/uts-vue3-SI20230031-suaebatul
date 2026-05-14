<template>
  <div>
    <div class="page-header">
      <div>
        <div class="page-title">Manajemen Produk</div>
        <div class="page-sub">CRUD produk dengan validasi form</div>
      </div>
      <button class="btn btn-primary" @click="bukaModalTambah">+ Tambah Produk</button>
    </div>

    <div class="section">
      <div class="section-body">
        <!-- Toolbar: Search + Filter Kategori (computed) -->
        <div class="toolbar">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input v-model="cariProduk" placeholder="Cari nama atau kode produk..." />
          </div>
          <div class="filter-chips">
            <div class="chip" :class="{ active: filterKategori === '' }" @click="filterKategori = ''">Semua</div>
            <div
              v-for="k in kategoriList" :key="k"
              class="chip" :class="{ active: filterKategori === k }"
              @click="filterKategori = k"
            >{{ k }}</div>
          </div>
        </div>

        <!-- Table -->
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kode</th><th>Nama Produk</th><th>Kategori</th>
                <th>Stok</th><th>Harga</th><th>Status</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in produkFiltered" :key="p.id">
                <td><span class="kode">{{ p.kode }}</span></td>
                <td>
                  <div style="font-weight:500">{{ p.nama }}</div>
                  <div class="sub">{{ p.deskripsi }}</div>
                </td>
                <td><span class="badge badge-green">{{ p.kategori }}</span></td>
                <td>
                  <span class="stock-val" :class="p.stok <= 10 ? 'stock-low' : 'stock-ok'">{{ p.stok }}</span>
                  <span class="sub"> unit</span>
                </td>
                <td class="mono">{{ formatRupiah(p.harga) }}</td>
                <td>
                  <span class="badge" :class="statusStok(p.stok).kelas">{{ statusStok(p.stok).label }}</span>
                </td>
                <td>
                  <div class="aksi-group">
                    <button class="btn btn-yellow btn-sm" @click="bukaMutasi(p)">± Stok</button>
                    <button class="btn btn-outline btn-sm" @click="bukaEdit(p)">Edit</button>
                    <button class="btn btn-danger btn-sm" @click="konfirmasiHapus(p.id)">Hapus</button>
                  </div>
                </td>
              </tr>
              <tr v-if="!produkFiltered.length">
                <td colspan="7">
                  <div class="empty-state">
                    <div class="empty-icon">▣</div>
                    <div class="empty-text">Tidak ada produk ditemukan</div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal Tambah/Edit -->
    <ModalProduk
      v-if="showModalProduk"
      :edit-mode="editMode"
      :edit-data="editData"
      :kategori-list="kategoriList"
      @tutup="showModalProduk = false"
    />

    <!-- Modal Mutasi -->
    <ModalMutasi
      v-if="showModalMutasi && produkAktif"
      :produk="produkAktif"
      @tutup="showModalMutasi = false"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useInventaris } from '@/stores/inventaris'
import { useFormat }     from '@/composables/useFormat'
import ModalProduk from '@/components/ModalProduk.vue'
import ModalMutasi from '@/components/ModalMutasi.vue'

const { produk, kategoriList, hapusProduk } = useInventaris()
const { formatRupiah, statusStok } = useFormat()

// ── Filter & Search (computed) ──
const cariProduk     = ref('')
const filterKategori = ref('')

const produkFiltered = computed(() => {
  let list = produk.value
  if (filterKategori.value) list = list.filter(p => p.kategori === filterKategori.value)
  if (cariProduk.value.trim()) {
    const q = cariProduk.value.toLowerCase()
    list = list.filter(p => p.nama.toLowerCase().includes(q) || p.kode.toLowerCase().includes(q))
  }
  return list
})

// ── Modal Produk ──
const showModalProduk = ref(false)
const editMode        = ref(false)
const editData        = ref(null)

function bukaModalTambah() {
  editMode.value = false; editData.value = null
  showModalProduk.value = true
}

function bukaEdit(p) {
  editMode.value = true; editData.value = { ...p }
  showModalProduk.value = true
}

function konfirmasiHapus(id) {
  if (confirm('Yakin ingin menghapus produk ini?')) hapusProduk(id)
}

// ── Modal Mutasi ──
const showModalMutasi = ref(false)
const produkAktif     = ref(null)

function bukaMutasi(p) {
  produkAktif.value = p
  showModalMutasi.value = true
}
</script>

<style scoped>
.page-header { margin-bottom: 28px; display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 26px; font-weight: 700; letter-spacing: -0.5px; }
.page-sub    { font-size: 13px; color: var(--muted); margin-top: 4px; }

.section { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); }
.section-body { padding: 20px 22px; }

.toolbar { display: flex; gap: 12px; margin-bottom: 18px; flex-wrap: wrap; }
.search-box {
  flex: 1; min-width: 200px;
  display: flex; align-items: center; gap: 8px;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 8px; padding: 9px 14px;
}
.search-box input { background: none; border: none; outline: none; color: var(--text); font-size: 13px; font-family: 'Sora',sans-serif; flex: 1; }
.search-box input::placeholder { color: var(--muted); }
.search-icon { color: var(--muted); font-size: 15px; }
.filter-chips { display: flex; gap: 8px; flex-wrap: wrap; }
.chip { padding: 8px 14px; border-radius: 20px; font-size: 12px; font-weight: 500; cursor: pointer; border: 1px solid var(--border); background: var(--surface); color: var(--muted); transition: all .2s; }
.chip.active { background: rgba(56,232,181,.15); border-color: var(--accent); color: var(--accent); }
.chip:hover:not(.active) { border-color: var(--text); color: var(--text); }

.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
thead th { text-align: left; padding: 10px 14px; font-size: 11px; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: .8px; border-bottom: 1px solid var(--border); }
tbody tr { border-bottom: 1px solid rgba(42,47,66,.5); transition: background .15s; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: rgba(255,255,255,.02); }
tbody td { padding: 13px 14px; vertical-align: middle; }

.kode { font-family: 'JetBrains Mono',monospace; font-size: 12px; color: var(--muted); }
.sub  { font-size: 11px; color: var(--muted); margin-top: 2px; }
.mono { font-family: 'JetBrains Mono',monospace; font-size: 12px; }
.stock-val { font-family: 'JetBrains Mono',monospace; font-weight: 500; }
.stock-low { color: var(--danger); }
.stock-ok  { color: var(--accent); }
.aksi-group { display: flex; gap: 6px; }

.empty-state { text-align: center; padding: 40px; color: var(--muted); }
.empty-icon  { font-size: 40px; margin-bottom: 10px; }
.empty-text  { font-size: 13px; }
</style>