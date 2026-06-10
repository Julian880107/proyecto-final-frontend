<script setup>
import { ref, onMounted } from 'vue'

import axios from 'axios'

import { useForm } from 'vee-validate'

import { productoSchema } from '../../schemas/productoSchema'

import InputField from '../../components/InputField.vue'

const categorias = ref([])

const imagen = ref(null)

const preview = ref(null)

const mensaje = ref('')

const cargando = ref(false)

const erroresLaravel = ref({})

const {
  values,
  errors,
  handleSubmit,
  defineField,
  resetForm,
} = useForm({
  validationSchema: productoSchema,
})

const [nombre] = defineField('nombre')

const [descripcion] = defineField('descripcion')

const [precio] = defineField('precio')

const [stock] = defineField('stock')

const [categoria_id] = defineField('categoria_id')

const cargarCategorias = async () => {

  try {

    const respuesta = await axios.get(
      'http://127.0.0.1:8000/api/categorias'
    )

    categorias.value = respuesta.data

  } catch (error) {

    mensaje.value = 'Error al cargar categorías'

  }

}

const onImageChange = (e) => {

  const file = e.target.files[0]

  if (!file) return

  imagen.value = file

  preview.value = URL.createObjectURL(file)

}

const guardar = handleSubmit(async () => {

  cargando.value = true

  erroresLaravel.value = {}

  try {

    const fd = new FormData()

    fd.append('nombre', values.nombre)

    fd.append('descripcion', values.descripcion || '')

    fd.append('precio', values.precio)

    fd.append('stock', values.stock)

    fd.append('categoria_id', values.categoria_id || '')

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

    resetForm()

    imagen.value = null

    preview.value = null

  } catch (error) {

    console.log(error.response)

    if (error.response?.status === 422) {

      erroresLaravel.value = error.response.data.errors

      mensaje.value = 'Errores de validación'

    } else {

      mensaje.value =
        error.response?.data?.message ||
        'Error al guardar producto'

    }

  } finally {

    cargando.value = false

    setTimeout(() => {

      mensaje.value = ''

    }, 3000)

  }

})

onMounted(() => {

  cargarCategorias()

})
</script>

<template>
  <main>

    <div class="page-header">

      <div>

        <h1>➕ Nuevo Producto</h1>

        <p>
          Registra productos con imagen y categoría.
        </p>

      </div>

      <RouterLink
        to="/admin/productos"
        class="volver"
      >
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

          <InputField
            v-model="nombre"
            label="Nombre del producto"
            placeholder="Ejemplo: iPhone 15 Pro"
            :error="
              errors.nombre ||
              erroresLaravel.nombre?.[0]
            "
          />

          <label>Descripción</label>

          <textarea
            v-model="descripcion"
            rows="5"
            placeholder="Descripción breve"
          ></textarea>

          <span
            v-if="erroresLaravel.descripcion"
            class="error-msg"
          >
            {{ erroresLaravel.descripcion[0] }}
          </span>

          <div class="two-columns">

            <InputField
              v-model="precio"
              type="number"
              label="Precio"
              placeholder="15000"
              :error="
                errors.precio ||
                erroresLaravel.precio?.[0]
              "
            />

            <InputField
              v-model="stock"
              type="number"
              label="Stock"
              placeholder="10"
              :error="
                errors.stock ||
                erroresLaravel.stock?.[0]
              "
            />

          </div>

          <label>Categoría</label>

          <select v-model="categoria_id">

            <option value="">
              Sin categoría
            </option>

            <option
              v-for="cat in categorias"
              :key="cat.id"
              :value="cat.id"
            >
              {{ cat.nombre }}
            </option>

          </select>

          <span
            v-if="erroresLaravel.categoria_id"
            class="error-msg"
          >
            {{ erroresLaravel.categoria_id[0] }}
          </span>

          <label>Imagen del producto</label>

          <div class="upload-box">

            <input
              type="file"
              accept="image/*"
              @change="onImageChange"
            />

            <p>
              Formatos: JPG, PNG, WEBP
            </p>

          </div>

          <span
            v-if="erroresLaravel.imagen"
            class="error-msg"
          >
            {{ erroresLaravel.imagen[0] }}
          </span>

          <button
            type="submit"
            :disabled="cargando"
            class="guardar-btn"
          >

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
            class="preview-img"
          />

          <div
            v-else
            class="preview-placeholder"
          >
            📷

            <span>
              Selecciona una imagen
            </span>

          </div>

          <div class="preview-info">

            <h3>
              {{ values.nombre || 'Nombre del producto' }}
            </h3>

            <p>
              {{ values.descripcion || 'Descripción del producto' }}
            </p>

            <strong>
              ${{ values.precio || '0.00' }}
            </strong>

            <small>
              Stock: {{ values.stock || 0 }}
            </small>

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

textarea,
select {
  width: 100%;
  margin-top: 10px;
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

.preview-info strong {
  display: block;
  color: #0f766e;
  font-size: 22px;
  margin-bottom: 8px;
}

.error-msg {
  display: block;
  margin-top: 6px;
  color: #dc2626;
  font-size: 14px;
  font-weight: bold;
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