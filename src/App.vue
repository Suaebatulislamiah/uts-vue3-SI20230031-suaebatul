<template>
  <div id="layout">
    <!-- Sidebar -->
    <AppSidebar :page="page" @navigate="page = $event" />

    <!-- Main Content -->
    <main class="main-content">
      <DashboardView  v-if="page === 'dashboard'" />
      <ProdukView     v-else-if="page === 'produk'" />
      <RiwayatView    v-else-if="page === 'riwayat'" />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppSidebar    from '@/components/AppSidebar.vue'
import DashboardView from '@/views/DashboardView.vue'
import ProdukView    from '@/views/ProdukView.vue'
import RiwayatView   from '@/views/RiwayatView.vue'

const page = ref('dashboard')
</script>

<style scoped>
#layout {
  display: flex;
  min-height: 100vh;
}
.main-content {
  margin-left: 240px;
  flex: 1;
  padding: 32px;
}
</style>