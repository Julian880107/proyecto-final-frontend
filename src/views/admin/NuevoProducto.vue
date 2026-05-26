<script setup>
import { reactive, ref } from 'vue'
import axios from 'axios'

const form = reactive({
  nombre: '',
  descripcion: '',
  precio: '',
  stock: '',
})

const imagen = ref(null)
const preview = ref(null)

const mensaje = ref('')
const cargando = ref(false)

const onImageChange = (e) => {
  const file = e.target.files[0]

  if (!file) return

  imagen.value = file

  preview.value = URL.createObjectURL(file)
}

const guardar = async () => {

  if (
    !form.nombre ||
    !form.precio ||
    !form.stock
  ) {
    mensaje.value = 'Completa todos los campos obligatorios'

    setTimeout(() => {
      mensaje.value = ''
    }, 3000)

    return
  }

  cargando.value = true

  try {

    const fd = new FormData()

    fd.append('nombre', form.nombre)
    fd.append('descripcion', form.descripcion)
    fd.append('precio', form.precio)
    fd.append('stock', form.stock)

    if (imagen.value) {
      fd.append('imagen', imagen.value)
    }

    await axios.post(
      'http://127.0.0.1:8000/api/productos',
      fd,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    )

    mensaje.value = 'Producto guardado correctamente'

    form.nombre = ''
    form.descripcion = ''
    form.precio = ''
    form.stock = ''

    imagen.value = null
    preview.value = null

  } catch (error) {

    mensaje.value = 'Error al guardar producto'

  } finally {

    cargando.value = false

    setTimeout(() => {
      mensaje.value = ''
    }, 3000)
  }
}
</script>

<template>
  <main>

    <div class="page-header">
      <div>
        <h1>➕ Nuevo Producto</h1>
        <p>Registra productos con imagen para mostrarlos en el catálogo.</p>
      </div>

      <RouterLink to="/admin/productos" class="volver">
        Ver productos
      </RouterLink>
    </div>

    <div class="form-card">

      <div class="form-section">

        <p
          v-if="mensaje"
          class="mensaje"
        >
          {{ mensaje }}
        </p>

        <form @submit.prevent="guardar">

          <label>Nombre del producto</label>
          <input
            v-model="form.nombre"
            type="text"
            placeholder="Ejemplo: iPhone 15 Pro"
          />

          <label>Descripción</label>
          <textarea
            v-model="form.descripcion"
            placeholder="Escribe una descripción breve del producto"
            rows="5"
          ></textarea>

          <div class="two-columns">

            <div>
              <label>Precio</label>
              <input
                v-model="form.precio"
                type="number"
                placeholder="Ejemplo: 15000"
              />
            </div>

            <div>
              <label>Stock</label>
              <input
                v-model="form.stock"
                type="number"
                placeholder="Ejemplo: 10"
              />
            </div>

          </div>

          <label>Imagen del producto</label>

          <div class="upload-box">
            <input
              type="file"
              accept="image/*"
              @change="onImageChange"
            />

            <p>Formatos recomendados: JPG, PNG o WEBP</p>
          </div>

          <button type="submit" :disabled="cargando" class="guardar-btn">

            <template v-if="cargando">
              Guardando...
            </template>

            <template v-else>
              Guardar producto
            </template>

          </button>

        </form>

      </div>

      <div class="preview-section">

        <h2>Vista previa</h2>

        <div class="preview-card">

          <img
            v-if="preview"
            :src="preview"
            alt="Preview"
            class="preview-img"
          />

          <div v-else class="preview-placeholder">
            📷
            <span>Selecciona una imagen</span>
          </div>

          <div class="preview-info">
            <h3>{{ form.nombre || 'Nombre del producto' }}</h3>
            <p>{{ form.descripcion || 'Descripción del producto' }}</p>
            <strong>${{ form.precio || '0.00' }}</strong>
            <small>Stock: {{ form.stock || 0 }}</small>
          </div>

        </div>

      </div>

    </div>

  </main>
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  gap: 20px;
}

.page-header h1 {
  margin: 0;
}

.page-header p {
  color: #64748b;
  margin-top: 5px;
}

.volver {
  background: #0f766e;
  color: white;
  padding: 12px 18px;
  border-radius: 14px;
  text-decoration: none;
  font-weight: bold;
}

.form-card {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 25px;
}

.form-section,
.preview-section {
  background: white;
  padding: 28px;
  border-radius: 22px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
}

label {
  display: block;
  font-weight: bold;
  color: #0f172a;
  margin-top: 14px;
}

.two-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.upload-box {
  border: 2px dashed #cbd5e1;
  border-radius: 18px;
  padding: 20px;
  background: #f8fafc;
  margin-top: 10px;
}

.upload-box p {
  color: #64748b;
  font-size: 14px;
}

.guardar-btn {
  width: 100%;
  margin-top: 18px;
  background: linear-gradient(135deg, #0f766e, #2563eb);
}

.mensaje {
  background: #ecfdf5;
  color: #166534;
  border: 1px solid #bbf7d0;
  padding: 12px;
  border-radius: 14px;
  font-weight: bold;
}

.preview-section h2 {
  margin-top: 0;
}

.preview-card {
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  overflow: hidden;
  background: #f8fafc;
}

.preview-img {
  width: 100%;
  height: 260px;
  object-fit: cover;
}

.preview-placeholder {
  height: 260px;
  background: linear-gradient(135deg, #e2e8f0, #f8fafc);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #64748b;
  font-size: 42px;
}

.preview-placeholder span {
  font-size: 15px;
}

.preview-info {
  padding: 20px;
}

.preview-info h3 {
  margin-top: 0;
}

.preview-info p {
  color: #64748b;
}

.preview-info strong {
  display: block;
  color: #0f766e;
  font-size: 22px;
  margin-bottom: 8px;
}

.preview-info small {
  color: #475569;
}

@media (max-width: 900px) {
  .form-card {
    grid-template-columns: 1fr;
  }

  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .two-columns {
    grid-template-columns: 1fr;
  }
}
</style>