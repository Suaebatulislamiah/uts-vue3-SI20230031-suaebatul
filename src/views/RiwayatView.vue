<template>
  <div>
    <div class="page-header">
      <div class="page-title">Riwayat Stok</div>
      <div class="page-sub">Histori semua pergerakan barang masuk dan keluar</div>
    </div>

    <div class="section">
      <div class="section-body">
        <!-- Toolbar -->
        <div class="toolbar">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input v-model="cariRiwayat" placeholder="Cari nama produk atau keterangan..." />
          </div>
          <div class="filter-chips">
            <div class="chip" :class="{ active: filterTipe === '' }"    @click="filterTipe = ''">Semua</div>
            <div class="chip" :class="{ active: filterTipe === 'in' }"  @click="filterTipe = 'in'">Masuk</div>
            <div class="chip" :class="{ active: filterTipe === 'out' }" @click="filterTipe = 'out'">Keluar</div>
          </div>
        </div>

        <div class="history-list" v-if="riwayatFiltered.length">
          <RiwayatItem
            v-for="r in riwayatFiltered"
            :key="r.id"
            :item="r"
            :show-stok-akhir="true"
          />
        </div>
        <div class="empty-state" v-else>
          <div class="empty-icon">◉</div>
          <div class="empty-text">Belum ada riwayat stok</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useInventaris } from '@/stores/inventaris'
import RiwayatItem from '@/components/RiwayatItem.vue'

const { riwayat } = useInventaris()

const cariRiwayat = ref('')
const filterTipe  = ref('')

const riwayatFiltered = computed(() => {
  let list = [...riwayat.value].reverse()
  if (filterTipe.value) list = list.filter(r => r.tipe === filterTipe.value)
  if (cariRiwayat.value.trim()) {
    const q = cariRiwayat.value.toLowerCase()
    list = list.filter(r =>
      r.produkNama.toLowerCase().includes(q) ||
      (r.keterangan || '').toLowerCase().includes(q)
    )
  }
  return list
})
</script>

<style scoped>
.page-header { margin-bottom: 28px; }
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
.filter-chips { display: flex; gap: 8px; }
.chip { padding: 8px 14px; border-radius: 20px; font-size: 12px; font-weight: 500; cursor: pointer; border: 1px solid var(--border); background: var(--surface); color: var(--muted); transition: all .2s; }
.chip.active { background: rgba(56,232,181,.15); border-color: var(--accent); color: var(--accent); }

.history-list { display: flex; flex-direction: column; gap: 10px; }
.empty-state { text-align: center; padding: 40px; color: var(--muted); }
.empty-icon  { font-size: 40px; margin-bottom: 10px; }
.empty-text  { font-size: 13px; }
</style>