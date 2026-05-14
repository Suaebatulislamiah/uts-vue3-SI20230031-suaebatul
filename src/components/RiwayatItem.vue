<template>
  <div class="history-item">
    <div class="history-dot" :class="item.tipe"></div>
    <div class="history-info">
      <div class="history-name">{{ item.produkNama }}</div>
      <div class="history-meta">
        {{ item.tipe === 'in' ? '📦 Barang Masuk' : '📤 Barang Keluar' }}
        <span v-if="item.keterangan"> · {{ item.keterangan }}</span>
      </div>
    </div>
    <div>
      <div class="history-qty" :class="item.tipe">
        {{ item.tipe === 'in' ? '+' : '-' }}{{ item.jumlah }} unit
      </div>
      <div v-if="showStokAkhir" class="history-akhir">Stok akhir: {{ item.stokAkhir }}</div>
    </div>
    <div class="history-time">{{ item.waktu }}</div>
  </div>
</template>

<script setup>
defineProps({
  item:          { type: Object, required: true },
  showStokAkhir: { type: Boolean, default: false },
})
</script>

<style scoped>
.history-item {
  display: flex; align-items: center; gap: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px; padding: 12px 16px;
}
.history-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.history-dot.in  { background: var(--accent); box-shadow: 0 0 8px var(--accent); }
.history-dot.out { background: var(--danger);  box-shadow: 0 0 8px var(--danger); }
.history-info { flex: 1; }
.history-name { font-size: 13px; font-weight: 500; }
.history-meta { font-size: 11px; color: var(--muted); margin-top: 2px; }
.history-qty  { font-family: 'JetBrains Mono', monospace; font-size: 14px; font-weight: 600; }
.history-qty.in  { color: var(--accent); }
.history-qty.out { color: var(--danger); }
.history-akhir { font-size: 11px; color: var(--muted); text-align: right; }
.history-time  { font-size: 11px; color: var(--muted); white-space: nowrap; }
</style>