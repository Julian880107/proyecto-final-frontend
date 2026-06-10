<script setup>
import { onMounted, ref, watch } from 'vue'
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'
import { useCarritoStore } from '../stores/carrito'

const carrito = useCarritoStore()
const route = useRoute()
const router = useRouter()

const productos = ref([])
const categorias = ref([])

const busqueda = ref(route.query.busqueda || '')
const categoriaId = ref(route.query.categoria_id || '')
const precioMin = ref(route.query.precio_min || '')
const precioMax = ref(route.query.precio_max || '')
const orden = ref(route.query.orden || 'nombre')
const dir = ref(route.query.dir || 'asc')
const pagina = ref(Number(route.query.page) || 1)

const meta = ref({})
const cargando = ref(false)
const mensaje = ref('')

let timer = null

const cargarCategorias = async () => {
  try {
    const respuesta = await axios.get('http://127.0.0.1:8000/api/categorias')
    categorias.value = respuesta.data
  } catch (error) {
    mensaje.value = 'Error al cargar categorías'
  }
}

const actualizarUrl = () => {
  router.push({
    query: {
      busqueda: busqueda.value || undefined,
      categoria_id: categoriaId.value || undefined,
      precio_min: precioMin.value || undefined,
      precio_max: precioMax.value || undefined,
      orden: orden.value || undefined,
      dir: dir.value || undefined,
      page: pagina.value > 1 ? pagina.value : undefined,
    },
  })
}

const cargarProductos = async () => {
  cargando.value = true

  try {
    const respuesta = await axios.get('http://127.0.0.1:8000/api/productos', {
      params: {
        busqueda: busqueda.value,
        categoria_id: categoriaId.value,
        precio_min: precioMin.value,
        precio_max: precioMax.value,
        orden: orden.value,
        dir: dir.value,
        page: pagina.value,
        por_pagina: 15,
      },
    })

    productos.value = respuesta.data.data
    meta.value = respuesta.data
  } catch (error) {
    mensaje.value = 'Error al cargar productos'
  } finally {
    cargando.value = false

    setTimeout(() => {
      mensaje.value = ''
    }, 3000)
  }
}

const cambiarCategoria = (id) => {
  categoriaId.value = id
  pagina.value = 1
  actualizarUrl()
  cargarProductos()
}

const cambiarPagina = (nuevaPagina) => {
  if (nuevaPagina < 1 || nuevaPagina > meta.value.last_page) return

  pagina.value = nuevaPagina
  actualizarUrl()
  cargarProductos()
}

const limpiarFiltros = () => {
  busqueda.value = ''
  categoriaId.value = ''
  precioMin.value = ''
  precioMax.value = ''
  orden.value = 'nombre'
  dir.value = 'asc'
  pagina.value = 1

  actualizarUrl()
  cargarProductos()
}

watch([busqueda, precioMin, precioMax, orden, dir], () => {
  clearTimeout(timer)

  timer = setTimeout(() => {
    pagina.value = 1
    actualizarUrl()
    cargarProductos()
  }, 300)
})

onMounted(() => {
  cargarCategorias()
  cargarProductos()
})
</script>

<template>
  <main class="container">
    <div class="catalogo-header">
      <div>
        <h1>Catálogo de productos</h1>
        <p>Busca, filtra y navega productos con paginación.</p>
      </div>
    </div>

    <section class="filtros-card">
      <input
        v-model="busqueda"
        type="text"
        placeholder="Buscar producto..."
      />

      <div class="filtros-grid">
        <input
          v-model="precioMin"
          type="number"
          placeholder="Precio mínimo"
        />

        <input
          v-model="precioMax"
          type="number"
          placeholder="Precio máximo"
        />

        <select v-model="orden">
          <option value="nombre">Ordenar por nombre</option>
          <option value="precio">Ordenar por precio</option>
          <option value="stock">Ordenar por stock</option>
        </select>

        <select v-model="dir">
          <option value="asc">Ascendente</option>
          <option value="desc">Descendente</option>
        </select>
      </div>

      <button @click="limpiarFiltros">
        Limpiar filtros
      </button>
    </section>

    <div class="tabs">
      <button
        class="tab"
        :class="{ activo: categoriaId === '' }"
        @click="cambiarCategoria('')"
      >
        Todos
      </button>

      <button
        v-for="categoria in categorias"
        :key="categoria.id"
        class="tab"
        :class="{ activo: Number(categoriaId) === categoria.id }"
        @click="cambiarCategoria(categoria.id)"
      >
        {{ categoria.nombre }}
      </button>
    </div>

    <p v-if="cargando">Cargando productos...</p>

    <p v-if="mensaje">{{ mensaje }}</p>

    <p v-if="meta.total">
      Mostrando {{ productos.length }} de {{ meta.total }} productos
    </p>

    <div class="grid">
      <div class="card" v-for="producto in productos" :key="producto.id">
        <img
          :src="producto.imagen_url || '/img/placeholder.png'"
          :alt="producto.nombre"
          class="producto-imagen"
          @error="e => e.target.src = '/img/placeholder.png'"
        />

        <span v-if="producto.categoria" class="categoria-badge">
          {{ producto.categoria.nombre }}
        </span>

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

    <div v-if="meta.last_page > 1" class="paginacion">
      <button
        :disabled="pagina === 1"
        @click="cambiarPagina(1)"
      >
        Primera
      </button>

      <button
        :disabled="pagina === 1"
        @click="cambiarPagina(pagina - 1)"
      >
        Anterior
      </button>

      <span>
        Página {{ meta.current_page }} de {{ meta.last_page }}
      </span>

      <button
        :disabled="pagina === meta.last_page"
        @click="cambiarPagina(pagina + 1)"
      >
        Siguiente
      </button>

      <button
        :disabled="pagina === meta.last_page"
        @click="cambiarPagina(meta.last_page)"
      >
        Última
      </button>
    </div>
  </main>
</template>

<style scoped>
.catalogo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.catalogo-header h1 {
  margin-bottom: 4px;
}

.catalogo-header p {
  color: #64748b;
}

.filtros-card {
  background: white;
  padding: 22px;
  border-radius: 20px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
  margin-bottom: 20px;
}

.filtros-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.tabs {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 20px 0;
}

.tab {
  background: white;
  color: #0f172a;
  border: 1px solid #e2e8f0;
}

.tab.activo {
  background: linear-gradient(135deg, #0f766e, #2563eb);
  color: white;
}

.producto-imagen {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 10px;
  background: #ddd;
}

.categoria-badge {
  display: inline-block;
  background: #dbeafe;
  color: #1d4ed8;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: bold;
}

.paginacion {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin: 30px 0;
  flex-wrap: wrap;
}

.paginacion span {
  font-weight: bold;
}

.paginacion button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 900px) {
  .filtros-grid {
    grid-template-columns: 1fr;
  }
}
</style>