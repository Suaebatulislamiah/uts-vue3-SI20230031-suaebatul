<template>
  <div>
    <div class="page-header">
      <div class="page-title">Dashboard</div>
      <div class="page-sub">Ringkasan stok dan kondisi inventaris Anda</div>
    </div>

    <!-- Alert stok menipis (watch reactive) -->
    <AlertMenipis :items="produkMenipis" />

    <!-- Stats reaktif (computed) -->
    <div class="stats-grid">
      <StatCard label="Total Produk"    :nilai="produk.length"         warna="green"  ikon="▣" />
      <StatCard label="Stok Menipis"    :nilai="produkMenipis.length"  warna="red"    ikon="⚠" />
      <StatCard label="Total Unit Stok" :nilai="totalStok"             warna="yellow" ikon="◈" />
      <StatCard label="Total Nilai Stok" :nilai="formatRupiah(totalNilai)" warna="blue" ikon="Rp" :kecil="true" />
    </div>

    <!-- Ringkasan per kategori -->
    <div class="section">
      <div class="section-head">
        <div class="section-title">Stok per Kategori</div>
      </div>
      <div class="section-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kategori</th><th>Jml Produk</th><th>Total Stok</th><th>Stok Menipis</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="k in ringkasanKategori" :key="k.nama">
                <td><span class="badge badge-green">{{ k.nama }}</span></td>
                <td>{{ k.jumlah }}</td>
                <td style="font-family:'JetBrains Mono',monospace">{{ k.stok }}</td>
                <td>
                  <span v-if="k.menipis > 0" class="badge badge-red">{{ k.menipis }} item</span>
                  <span v-else class="badge badge-green">Aman</span>
                </td>
              </tr>
              <tr v-if="!ringkasanKategori.length">
                <td colspan="4" class="empty-cell">Belum ada data</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Aktivitas terakhir -->
    <div class="section">
      <div class="section-head">
        <div class="section-title">Aktivitas Terakhir</div>
      </div>
      <div class="section-body">
        <div class="history-list" v-if="riwayat.length">
          <RiwayatItem
            v-for="r in [...riwayat].reverse().slice(0, 5)"
            :key="r.id"
            :item="r"
          />
        </div>
        <div class="empty-state" v-else>
          <div class="empty-icon">◉</div>
          <div class="empty-text">Belum ada aktivitas stok</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useInventaris } from '@/stores/inventaris'
import { useFormat }     from '@/composables/useFormat'
import AlertMenipis from '@/components/AlertMenipis.vue'
import StatCard     from '@/components/StatCard.vue'
import RiwayatItem  from '@/components/RiwayatItem.vue'

const { produk, riwayat, produkMenipis, totalStok, totalNilai, ringkasanKategori } = useInventaris()
const { formatRupiah } = useFormat()
</script>

<style scoped>
.page-header { margin-bottom: 28px; }
.page-title  { font-size: 26px; font-weight: 700; letter-spacing: -0.5px; }
.page-sub    { font-size: 13px; color: var(--muted); margin-top: 4px; }

.stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 28px; }

.section { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); margin-bottom: 24px; }
.section-head { padding: 18px 22px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
.section-title { font-size: 15px; font-weight: 600; }
.section-body { padding: 20px 22px; }

.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
thead th { text-align: left; padding: 10px 14px; font-size: 11px; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: .8px; border-bottom: 1px solid var(--border); }
tbody tr { border-bottom: 1px solid rgba(42,47,66,.5); transition: background .15s; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: rgba(255,255,255,.02); }
tbody td { padding: 13px 14px; vertical-align: middle; }
.empty-cell { text-align: center; color: var(--muted); padding: 20px; }

.history-list { display: flex; flex-direction: column; gap: 10px; }
.empty-state { text-align: center; padding: 40px; color: var(--muted); }
.empty-icon  { font-size: 40px; margin-bottom: 10px; }
.empty-text  { font-size: 13px; }
</style>