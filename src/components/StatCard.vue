<template>
  <div class="stat-card" :class="warna">
    <div class="stat-label">{{ label }}</div>
    <div class="stat-value" :class="warna" :style="kecil ? 'font-size:20px' : ''">{{ nilai }}</div>
    <div class="stat-icon">{{ ikon }}</div>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  nilai: [String, Number],
  warna: { type: String, default: 'green' }, // green | red | yellow | blue
  ikon:  String,
  kecil: { type: Boolean, default: false },
})
</script>

<style scoped>
.stat-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px 22px;
  position: relative;
  overflow: hidden;
}
.stat-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
}
.stat-card.green::before  { background: var(--accent); }
.stat-card.red::before    { background: var(--danger); }
.stat-card.yellow::before { background: var(--warning); }
.stat-card.blue::before   { background: #60a5fa; }

.stat-label { font-size: 11px; color: var(--muted); font-weight: 500; text-transform: uppercase; letter-spacing: .8px; }
.stat-value { font-size: 32px; font-weight: 700; margin-top: 8px; font-family: 'JetBrains Mono', monospace; }
.stat-value.green  { color: var(--accent); }
.stat-value.red    { color: var(--danger); }
.stat-value.yellow { color: var(--warning); }
.stat-value.blue   { color: #60a5fa; }
.stat-icon { position: absolute; right: 18px; top: 50%; transform: translateY(-50%); font-size: 36px; opacity: .1; }
</style>