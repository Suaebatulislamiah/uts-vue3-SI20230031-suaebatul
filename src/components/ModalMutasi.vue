<template>
  <Teleport to="body">
    <div class="modal-overlay" @click.self="$emit('tutup')">
      <div class="modal">
        <div class="modal-head">
          <div class="modal-title">Mutasi Stok Produk</div>
          <button class="modal-close" @click="$emit('tutup')">×</button>
        </div>

        <div class="modal-body">
          <div class="product-summary">
            <div class="product-name">{{ produk.nama }}</div>
            <div class="product-meta">
              <span>{{ produk.kode }}</span>
              <span class="badge badge-green">Stok saat ini: {{ produk.stok }}</span>
            </div>
          </div>

          <div class="form-grid">
            <div class="form-group full">
              <label class="form-label">Tipe Mutasi</label>
              <div class="toggle-group">
                <button
                  type="button"
                  :class="{ active: form.tipe === 'in' }"
                  @click="form.tipe = 'in'"
                >Tambah</button>
                <button
                  type="button"
                  :class="{ active: form.tipe === 'out' }"
                  @click="form.tipe = 'out'"
                >Kurangi</button>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Jumlah *</label>
              <input
                class="form-input"
                :class="{ error: err.mutJumlah }"
                v-model.number="form.jumlah"
                type="number"
                min="1"
                placeholder="Masukkan jumlah"
              />
              <span class="error-msg" v-if="err.mutJumlah">{{ err.mutJumlah }}</span>
            </div>

            <div class="form-group full">
              <label class="form-label">Keterangan</label>
              <textarea
                class="form-textarea"
                v-model="form.keterangan"
                placeholder="Opsional: alasan mutasi atau catatan"
              ></textarea>
            </div>
          </div>
        </div>

        <div class="modal-foot">
          <button class="btn btn-outline" @click="$emit('tutup')">Batal</button>
          <button class="btn btn-primary" @click="handleSimpan">
            Simpan Mutasi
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
  produk: { type: Object, required: true }
})
const emit = defineEmits(['tutup'])

const { mutasiStok } = useInventaris()
const { err, validasiMutasi, resetErr } = useFormValidasi()

const form = reactive({
  tipe: 'in',
  jumlah: 0,
  keterangan: ''
})

function handleSimpan() {
  resetErr()
  if (!validasiMutasi(form, props.produk.stok, form.tipe)) return

  const success = mutasiStok(props.produk.id, form.tipe, form.jumlah, form.keterangan)
  if (!success) {
    err.value.mutJumlah = 'Mutasi gagal, periksa kembali jumlah stok'
    return
  }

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
  border-radius: 16px; width: 500px; max-width: 95vw; max-height: 90vh;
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

.product-summary { margin-bottom: 18px; }
.product-name { font-size: 15px; font-weight: 700; margin-bottom: 6px; }
.product-meta { display: flex; gap: 12px; flex-wrap: wrap; color: var(--muted); font-size: 13px; }

.form-grid { display: grid; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-label { font-size: 12px; font-weight: 500; color: var(--muted); }
.form-input, .form-textarea {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 8px; padding: 10px 14px; color: var(--text);
  font-size: 13px; font-family: 'Sora', sans-serif; outline: none; transition: border .2s;
}
.form-input:focus, .form-textarea:focus { border-color: var(--accent); }
.form-input.error { border-color: var(--danger); }
.form-textarea { resize: vertical; min-height: 80px; }
.error-msg { font-size: 11px; color: var(--danger); }

.toggle-group { display: flex; gap: 8px; }
.toggle-group button {
  flex: 1; padding: 10px 14px; border-radius: 8px;
  border: 1px solid var(--border); background: var(--surface);
  color: var(--text); cursor: pointer; transition: all .2s;
}
.toggle-group button.active { background: var(--accent); color: #fff; border-color: transparent; }
.toggle-group button:hover { border-color: var(--text); }
</style>
