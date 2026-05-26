<script setup>
import { computed, onMounted, ref } from 'vue'
import { getProductos } from '../services/productoService'
import { useCarritoStore } from '../stores/carrito'

const carrito = useCarritoStore()

const productos = ref([])
const busqueda = ref('')
const cargando = ref(false)
const mensaje = ref('')

const productosFiltrados = computed(() =>
  productos.value.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.value.toLowerCase()),
  ),
)

const cargarProductos = async () => {
  cargando.value = true

  try {
    const respuesta = await getProductos()
    productos.value = respuesta.data
  } catch (error) {
    mensaje.value = 'Error al cargar productos'
  } finally {
    cargando.value = false

    setTimeout(() => {
      mensaje.value = ''
    }, 3000)
  }
}

onMounted(() => {
  cargarProductos()
})
</script>

<template>
  <main class="container">
    <h1>Catálogo de productos</h1>

    <input
      v-model="busqueda"
      type="text"
      placeholder="Buscar producto..."
    />

    <p v-if="cargando">Cargando productos...</p>

    <p v-if="mensaje">{{ mensaje }}</p>

    <div class="grid">
      <div class="card" v-for="producto in productosFiltrados" :key="producto.id">
        <img
          :src="producto.imagen_url || '/img/placeholder.png'"
          :alt="producto.nombre"
          class="producto-imagen"
          @error="e => e.target.src = '/img/placeholder.png'"
        />

        <h3>{{ producto.nombre }}</h3>

        <p>{{ producto.descripcion }}</p>

        <strong>${{ producto.precio }}</strong>

        <p>Stock: {{ producto.stock }}</p>

        <RouterLink :to="`/catalogo/${producto.id}`">
          Ver detalle
        </RouterLink>

        <button @click="carrito.agregar(producto)">
          <template v-if="carrito.cantidadDeProducto(producto.id) > 0">
            En carrito ({{ carrito.cantidadDeProducto(producto.id) }})
          </template>

          <template v-else>
            Agregar al carrito
          </template>
        </button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.producto-imagen {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 10px;
  background: #ddd;
}
</style>