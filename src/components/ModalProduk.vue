<template>
  <Teleport to="body">
    <div class="modal-overlay" @click.self="$emit('tutup')">
      <div class="modal">
        <div class="modal-head">
          <div class="modal-title">{{ editMode ? 'Edit Produk' : 'Tambah Produk Baru' }}</div>
          <button class="modal-close" @click="$emit('tutup')">×</button>
        </div>

        <div class="modal-body">
          <div class="form-grid">
            <!-- Kode -->
            <div class="form-group">
              <label class="form-label">Kode Produk *</label>
              <input class="form-input" :class="{ error: err.kode }"
                v-model="form.kode" placeholder="e.g. PRD-001" />
              <span class="error-msg" v-if="err.kode">{{ err.kode }}</span>
            </div>

            <!-- Kategori -->
            <div class="form-group">
              <label class="form-label">Kategori *</label>
              <select class="form-select" :class="{ error: err.kategori }" v-model="form.kategori">
                <option value="">-- Pilih Kategori --</option>
                <option v-for="k in kategoriList" :key="k">{{ k }}</option>
                <option value="__new__">+ Kategori Baru</option>
              </select>
              <span class="error-msg" v-if="err.kategori">{{ err.kategori }}</span>
            </div>

            <!-- Kategori baru -->
            <div class="form-group full" v-if="form.kategori === '__new__'">
              <label class="form-label">Nama Kategori Baru</label>
              <input class="form-input" v-model="form._kategoriBaruInput" placeholder="Masukkan kategori baru" />
            </div>

            <!-- Nama -->
            <div class="form-group full">
              <label class="form-label">Nama Produk *</label>
              <input class="form-input" :class="{ error: err.nama }"
                v-model="form.nama" placeholder="Nama produk" />
              <span class="error-msg" v-if="err.nama">{{ err.nama }}</span>
            </div>

            <!-- Harga -->
            <div class="form-group">
              <label class="form-label">Harga Satuan (Rp) *</label>
              <input class="form-input" :class="{ error: err.harga }"
                v-model.number="form.harga" type="number" min="0" placeholder="0" />
              <span class="error-msg" v-if="err.harga">{{ err.harga }}</span>
            </div>

            <!-- Stok -->
            <div class="form-group">
              <label class="form-label">Stok Awal *</label>
              <input class="form-input" :class="{ error: err.stok }"
                v-model.number="form.stok" type="number" min="0" placeholder="0"
                :disabled="editMode" />
              <span class="error-msg" v-if="err.stok">{{ err.stok }}</span>
            </div>

            <!-- Deskripsi -->
            <div class="form-group full">
              <label class="form-label">Deskripsi</label>
              <textarea class="form-textarea" v-model="form.deskripsi"
                placeholder="Deskripsi singkat produk (opsional)"></textarea>
            </div>
          </div>
        </div>

        <div class="modal-foot">
          <button class="btn btn-outline" @click="$emit('tutup')">Batal</button>
          <button class="btn btn-primary" @click="handleSimpan">
            {{ editMode ? 'Simpan Perubahan' : 'Tambah Produk' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { reactive } from 'vue'
import { useFormValidasi } from '@/composables/useFormValidasi'
import { useInventaris } from '@/stores/inventaris'

const props = defineProps({
  editMode:    { type: Boolean, default: false },
  editData:    { type: Object,  default: null  },
  kategoriList:{ type: Array,   default: () => [] },
})
const emit = defineEmits(['tutup', 'berhasil'])

const { produk, tambahProduk, updateProduk, tambahKategori } = useInventaris()
const { err, validasiProduk, resetErr } = useFormValidasi(produk)

const form = reactive(
  props.editData
    ? { ...props.editData, _kategoriBaruInput: '' }
    : { kode: '', nama: '', kategori: '', harga: 0, stok: 0, deskripsi: '', _kategoriBaruInput: '' }
)

function handleSimpan() {
  resetErr()
  if (!validasiProduk(form, props.editData?.id ?? null)) return

  let kategori = form.kategori
  if (kategori === '__new__' && form._kategoriBaruInput?.trim()) {
    kategori = form._kategoriBaruInput.trim()
    tambahKategori(kategori)
  }

  if (props.editMode && props.editData) {
    updateProduk(props.editData.id, { ...form, kategori })
  } else {
    tambahProduk({ ...form, kategori })
  }
  emit('berhasil')
  emit('tutup')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,.65);
  display: flex; align-items: center; justify-content: center;
  z-index: 200; backdrop-filter: blur(4px);
  animation: fadeIn .2s ease;
}
.modal {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px; width: 520px; max-width: 95vw; max-height: 90vh;
  overflow-y: auto; box-shadow: 0 24px 64px rgba(0,0,0,.6);
  animation: slideUp .25s ease;
}
.modal-head {
  padding: 22px 26px; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
}
.modal-title { font-size: 16px; font-weight: 600; }
.modal-close { background: none; border: none; color: var(--muted); font-size: 22px; cursor: pointer; transition: color .2s; line-height: 1; }
.modal-close:hover { color: var(--text); }
.modal-body { padding: 24px 26px; }
.modal-foot { padding: 18px 26px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end; gap: 10px; }

.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group.full { grid-column: 1 / -1; }
.form-label { font-size: 12px; font-weight: 500; color: var(--muted); }
.form-input, .form-select, .form-textarea {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 8px; padding: 10px 14px; color: var(--text);
  font-size: 13px; font-family: 'Sora', sans-serif; outline: none; transition: border .2s;
}
.form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--accent); }
.form-input.error, .form-select.error { border-color: var(--danger); }
.form-input:disabled { opacity: .5; cursor: not-allowed; }
.form-select { cursor: pointer; }
.form-select option { background: var(--card); }
.form-textarea { resize: vertical; min-height: 70px; }
.error-msg { font-size: 11px; color: var(--danger); }
</style>