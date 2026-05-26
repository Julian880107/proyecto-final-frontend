<script setup>
import { onMounted, ref } from 'vue'
import { getProductos } from '../services/productoService'
import CartIcon from '../components/CartIcon.vue'

const productos = ref([])

const cargarProductos = async () => {
  const respuesta = await getProductos()
  productos.value = respuesta.data.slice(0, 3)
}

onMounted(() => {
  cargarProductos()
})
</script>

<template>
  <main class="container">
    <section class="hero">

      <h1>Tienda Online</h1>

      <CartIcon />

      <p>
        Bienvenido a nuestra tienda.
        Consulta nuestro catálogo de productos.
      </p>

      <div class="botones">
        <RouterLink to="/catalogo">
          Ver catálogo
        </RouterLink>

        <RouterLink to="/admin">
          Panel admin
        </RouterLink>
      </div>

    </section>

    <section>
      <h2>Últimos productos</h2>

      <div class="grid">
        <div class="card" v-for="producto in productos" :key="producto.id">

          <h3>{{ producto.nombre }}</h3>

          <p>{{ producto.descripcion }}</p>

          <strong>${{ producto.precio }}</strong>

          <RouterLink :to="`/catalogo/${producto.id}`">
            Ver detalle
          </RouterLink>

        </div>
      </div>
    </section>
  </main>
</template>