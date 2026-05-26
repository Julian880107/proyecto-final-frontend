<script setup>
import { onMounted, ref } from 'vue'
import { getProductos } from '../../services/productoService'

const productos = ref([])

const cargarProductos = async () => {
  const respuesta = await getProductos()
  productos.value = respuesta.data
}

onMounted(() => {
  cargarProductos()
})
</script>

<template>
  <main>

    <div class="header">
      <div>
        <h1>📦 Administrar productos</h1>
        <p>Gestiona todos los productos de la tienda</p>
      </div>

      <RouterLink to="/admin/nuevo" class="nuevo-btn">
        + Nuevo producto
      </RouterLink>
    </div>

    <div class="tabla-container">

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
          </tr>
        </thead>

        <tbody>

          <tr
            v-for="producto in productos"
            :key="producto.id"
          >

            <td>#{{ producto.id }}</td>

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

          </tr>

        </tbody>

      </table>

    </div>

  </main>
</template>

<style scoped>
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

@media (max-width: 768px) {

  .header {
    flex-direction: column;
    align-items: flex-start;
  }

  table {
    min-width: 700px;
  }

  .tabla-container {
    overflow-x: auto;
  }
}
</style>