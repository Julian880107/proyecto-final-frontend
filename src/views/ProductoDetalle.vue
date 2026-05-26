<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getProducto } from '../services/productoService'

const props = defineProps({
  id: String,
})

const router = useRouter()

const producto = ref(null)

const cargarProducto = async () => {
  const respuesta = await getProducto(props.id)
  producto.value = respuesta.data
}

onMounted(() => {
  cargarProducto()
})
</script>

<template>
  <main class="container">
    <div v-if="producto" class="detalle">
      <h1>{{ producto.nombre }}</h1>

      <p>{{ producto.descripcion }}</p>

      <h2>${{ producto.precio }}</h2>

      <p>Stock disponible: {{ producto.stock }}</p>

      <button @click="router.back()">
        Volver al catálogo
      </button>
    </div>
  </main>
</template>