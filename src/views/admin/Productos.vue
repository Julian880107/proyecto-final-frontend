<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

import echo from '../../plugins/echo'

import { getProductos } from '../../services/productoService'

import { useAuthStore } from '../../stores/auth'

const auth = useAuthStore()

const productos = ref([])

const pedidosNuevos = ref([])

const cargarProductos = async () => {
  const respuesta = await getProductos()

  productos.value = respuesta.data.data || respuesta.data
}

const cambiarRol = (rol) => {
  auth.cambiarRol(rol)
}

const detectarActualizacionProductos = () => {
  cargarProductos()
}

onMounted(async () => {
  await auth.fetchUser()

  cargarProductos()

  window.addEventListener(
    'storage',
    detectarActualizacionProductos
  )

  echo
    .channel('admin-panel')
    .listen('NuevoPedidoRecibido', (e) => {
      pedidosNuevos.value.unshift(e)

      cargarProductos()

      setTimeout(() => {
        pedidosNuevos.value.pop()
      }, 15000)
    })
})

onUnmounted(() => {
  echo.leave('admin-panel')

  window.removeEventListener(
    'storage',
    detectarActualizacionProductos
  )
})
</script>

<template>
  <main>
    <TransitionGroup name="toast" tag="div" class="toast-container">
      <div
        v-for="pedido in pedidosNuevos"
        :key="pedido.id"
        class="toast"
      >
        <div class="toast-header">
          <strong>
            🛒 Nuevo pedido #{{ pedido.id }}
          </strong>

          <span>
            ${{ pedido.total }}
          </span>
        </div>

        <p class="toast-cliente">
          Cliente: {{ pedido.cliente }}
        </p>

        <div
          v-for="producto in pedido.productos"
          :key="producto.nombre"
          class="toast-producto"
        >
          <img
            :src="producto.imagen_url || '/img/placeholder.png'"
            :alt="producto.nombre"
            class="toast-img"
          />

          <div>
            <strong>
              {{ producto.nombre }}
            </strong>

            <p>
              {{ producto.descripcion }}
            </p>

            <small>
              Cantidad: {{ producto.cantidad }} —
              Precio: ${{ producto.precio }}
            </small>
          </div>
        </div>
      </div>
    </TransitionGroup>

    <div class="header">
      <div>
        <h1>📦 Administrar productos</h1>

        <p>
          Gestiona todos los productos de la tienda
        </p>

        <div class="roles-demo">
          <button @click="cambiarRol('admin')">
            Admin
          </button>

          <button @click="cambiarRol('editor')">
            Editor
          </button>

          <button @click="cambiarRol('cliente')">
            Cliente
          </button>
        </div>
      </div>

      <div class="header-actions">
        <span
          v-if="auth.user"
          class="rol-badge"
        >
          {{ auth.user.rol }}
        </span>

        <RouterLink
          v-can="'crear'"
          to="/admin/nuevo"
          class="nuevo-btn"
        >
          + Nuevo producto
        </RouterLink>
      </div>
    </div>

    <div class="tabla-container">
      <table>
        <thead>
          <tr>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="producto in productos"
            :key="producto.id"
          >
            <td>
              <img
                :src="producto.imagen_url || '/img/placeholder.png'"
                :alt="producto.nombre"
                class="producto-img"
              />
            </td>

            <td>
              <div class="nombre">
                {{ producto.nombre }}
              </div>

              <small>
                {{ producto.descripcion }}
              </small>
            </td>

            <td class="precio">
              ${{ producto.precio }}
            </td>

            <td>
              <span
                class="stock"
                :class="{
                  bajo: producto.stock < 5
                }"
              >
                {{ producto.stock }} unidades
              </span>
            </td>

            <td>
              <div class="acciones">
                <button
                  v-can="'editar'"
                  class="editar-btn"
                >
                  Editar
                </button>

                <button
                  v-can="'eliminar'"
                  class="eliminar-btn"
                >
                  Eliminar
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>

<style scoped>
.toast-container {
  position: fixed;
  top: 25px;
  right: 25px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.toast {
  background: white;
  color: #0f172a;
  padding: 18px;
  border-radius: 18px;
  width: 390px;
  max-height: 520px;
  overflow-y: auto;
  box-shadow: 0 12px 35px rgba(15, 23, 42, 0.28);
  border-left: 6px solid #0f766e;
}

.toast-header {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  color: #0f766e;
  font-size: 16px;
}

.toast-cliente {
  margin: 8px 0 12px;
  color: #475569;
  font-weight: bold;
}

.toast-producto {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid #e2e8f0;
}

.toast-img {
  width: 62px;
  height: 62px;
  border-radius: 12px;
  object-fit: cover;
  background: #e5e7eb;
}

.toast-producto p {
  margin: 4px 0;
  color: #64748b;
  font-size: 13px;
}

.toast-producto small {
  color: #0f766e;
  font-weight: bold;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.4s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(40px);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  gap: 20px;
}

.header h1 {
  margin: 0;
}

.header p {
  color: #64748b;
  margin-top: 5px;
}

.roles-demo {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.roles-demo button {
  background: #0f172a;
  color: white;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.rol-badge {
  background: #dbeafe;
  color: #1d4ed8;
  padding: 8px 14px;
  border-radius: 999px;
  font-weight: bold;
  text-transform: capitalize;
}

.nuevo-btn {
  background: linear-gradient(135deg, #0f766e, #2563eb);
  color: white;
  padding: 12px 18px;
  border-radius: 14px;
  text-decoration: none;
  font-weight: bold;
  box-shadow: 0 10px 25px rgba(37, 99, 235, 0.18);
}

.tabla-container {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #0f172a;
}

th {
  color: white;
  padding: 18px;
  text-align: left;
}

td {
  padding: 18px;
  border-bottom: 1px solid #e2e8f0;
}

tbody tr:hover {
  background: #f8fafc;
}

.producto-img {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 14px;
  background: #e5e7eb;
}

.nombre {
  font-weight: bold;
  margin-bottom: 5px;
}

small {
  color: #64748b;
}

.precio {
  font-weight: bold;
  color: #0f766e;
}

.stock {
  background: #dcfce7;
  color: #166534;
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: bold;
}

.stock.bajo {
  background: #fee2e2;
  color: #991b1b;
}

.acciones {
  display: flex;
  gap: 10px;
}

.editar-btn {
  background: #2563eb;
  color: white;
}

.eliminar-btn {
  background: #dc2626;
  color: white;
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
  }

  table {
    min-width: 800px;
  }

  .tabla-container {
    overflow-x: auto;
  }

  .toast {
    width: 90vw;
  }
}
</style>