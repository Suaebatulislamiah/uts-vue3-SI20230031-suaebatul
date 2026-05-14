<template>
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-mark">⬡ SiInventaris</div>
      <div class="logo-sub">Manajemen Stok UMKM</div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-label">Menu</div>
      <div
        v-for="item in navItems"
        :key="item.key"
        class="nav-item"
        :class="{ active: page === item.key }"
        @click="$emit('navigate', item.key)"
      >
        <span class="icon">{{ item.icon }}</span>
        {{ item.label }}
      </div>
    </nav>
    <div class="sidebar-footer">
      <div class="version">v1.0.0</div>
    </div>
  </aside>
</template>

<script setup>
defineProps({ page: String })
defineEmits(['navigate'])

const navItems = [
  { key: 'dashboard', icon: '◈', label: 'Dashboard' },
  { key: 'produk',    icon: '▣', label: 'Produk' },
  { key: 'riwayat',  icon: '◉', label: 'Riwayat Stok' },
]
</script>

<style scoped>
.sidebar {
  width: 240px;
  min-height: 100vh;
  background: var(--surface);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0; left: 0;
  z-index: 100;
}
.sidebar-logo {
  padding: 28px 24px 20px;
  border-bottom: 1px solid var(--border);
}
.logo-mark {
  font-size: 22px; font-weight: 700; letter-spacing: -0.5px;
  background: linear-gradient(135deg, var(--accent), #0abbf0);
  background-clip: text;
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.logo-sub { font-size: 11px; color: var(--muted); margin-top: 2px; }

.sidebar-nav { padding: 16px 12px; flex: 1; }
.nav-label {
  font-size: 10px; font-weight: 600; color: var(--muted);
  letter-spacing: 1.5px; padding: 8px 12px 6px; text-transform: uppercase;
}
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px; border-radius: 8px;
  font-size: 13.5px; font-weight: 500; color: var(--muted);
  cursor: pointer; transition: all .2s; margin-bottom: 2px;
}
.nav-item:hover { background: var(--card); color: var(--text); }
.nav-item.active { background: rgba(56,232,181,.12); color: var(--accent); }
.icon { font-size: 17px; width: 20px; text-align: center; }

.sidebar-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--border);
}
.version { font-size: 11px; color: var(--muted); }
</style>