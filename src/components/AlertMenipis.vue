<template>
  <div class="alert-banner" v-if="items.length">
    <div class="alert-icon">⚠️</div>
    <div>
      <div class="alert-title">Peringatan! {{ items.length }} produk stok menipis (≤ 10 unit)</div>
      <ul class="alert-list">
        <li v-for="p in items" :key="p.id">
          {{ p.nama }} — sisa <strong>{{ p.stok }}</strong> unit
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
defineProps({ items: { type: Array, default: () => [] } })
</script>

<style scoped>
.alert-banner {
  background: rgba(255,77,109,.1);
  border: 1px solid rgba(255,77,109,.3);
  border-left: 4px solid var(--danger);
  border-radius: var(--radius);
  padding: 14px 18px;
  margin-bottom: 24px;
  display: flex; align-items: flex-start; gap: 12px;
  animation: slideIn .3s ease;
}
.alert-icon { font-size: 20px; }
.alert-title { font-size: 13px; font-weight: 600; color: var(--danger); }
.alert-list { margin-top: 6px; }
.alert-list li { font-size: 12px; color: var(--text); margin-top: 3px; list-style: none; }
.alert-list li::before { content: '• '; color: var(--danger); }
</style>