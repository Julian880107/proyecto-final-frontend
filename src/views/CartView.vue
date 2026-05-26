<script setup>
import { useCarritoStore } from '../stores/carrito'

const carrito = useCarritoStore()

const finalizarCompra = () => {
  alert('Compra realizada correctamente')

  carrito.vaciar()
}

const vaciarCarrito = () => {
  const confirmar = confirm('¿Vaciar carrito?')

  if (confirmar) {
    carrito.vaciar()
  }
}
</script>

<template>
  <main class="container">

    <div class="cart-header">
      <div>
        <h1>🛒 Carrito de compras</h1>
        <p>Administra tus productos seleccionados</p>
      </div>

      <div class="total-box">
        <span>Total</span>
        <h2>${{ carrito.totalPrecio }}</h2>
      </div>
    </div>

    <div v-if="carrito.items.length === 0" class="empty-cart">
      <h2>Tu carrito está vacío</h2>
      <p>Agrega productos desde el catálogo.</p>
    </div>

    <div v-else>

      <div
        class="card producto-card"
        v-for="producto in carrito.items"
        :key="producto.id"
      >

        <img
          :src="producto.imagen_url || '/img/placeholder.png'"
          :alt="producto.nombre"
          class="producto-imagen"
        />

        <div class="info">
          <h2>{{ producto.nombre }}</h2>

          <p class="precio">
            Precio unitario:
            <strong>${{ producto.precio }}</strong>
          </p>

          <p class="subtotal">
            Subtotal:
            <strong>
              ${{ producto.precio * producto.cantidad }}
            </strong>
          </p>

          <div class="acciones">

            <button
              class="cantidad-btn"
              @click="
                carrito.cambiarCantidad(
                  producto.id,
                  producto.cantidad - 1
                )
              "
            >
              -
            </button>

            <span class="cantidad">
              {{ producto.cantidad }}
            </span>

            <button
              class="cantidad-btn"
              @click="
                carrito.cambiarCantidad(
                  producto.id,
                  producto.cantidad + 1
                )
              "
            >
              +
            </button>

            <button
              class="eliminar"
              @click="carrito.quitar(producto.id)"
            >
              Eliminar
            </button>

          </div>
        </div>

      </div>

      <div class="acciones-finales">

        <button class="vaciar" @click="vaciarCarrito">
          Vaciar carrito
        </button>

        <button class="comprar" @click="finalizarCompra">
          Finalizar compra
        </button>

      </div>

    </div>

  </main>
</template>

<style scoped>
.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  gap: 20px;
}

.cart-header h1 {
  margin: 0;
}

.cart-header p {
  color: #64748b;
}

.total-box {
  background: linear-gradient(135deg, #0f766e, #2563eb);
  color: white;
  padding: 18px 24px;
  border-radius: 18px;
  min-width: 180px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.2);
}

.total-box h2 {
  margin: 8px 0 0;
}

.empty-cart {
  background: white;
  padding: 40px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
}

.producto-card {
  display: flex;
  gap: 24px;
  align-items: center;
}

.producto-imagen {
  width: 170px;
  height: 170px;
  object-fit: cover;
  border-radius: 18px;
  background: #e5e7eb;
}

.info {
  flex: 1;
}

.info h2 {
  margin-top: 0;
}

.precio,
.subtotal {
  color: #475569;
}

.acciones {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 15px;
}

.cantidad-btn {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  font-size: 18px;
}

.cantidad {
  min-width: 30px;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
}

.eliminar {
  background: #dc2626;
}

.eliminar:hover {
  background: #b91c1c;
}

.acciones-finales {
  display: flex;
  justify-content: flex-end;
  gap: 14px;
  margin-top: 25px;
}

.vaciar {
  background: #475569;
}

.vaciar:hover {
  background: #334155;
}

.comprar {
  background: linear-gradient(135deg, #0f766e, #2563eb);
}

@media (max-width: 768px) {
  .producto-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .producto-imagen {
    width: 100%;
    height: 220px;
  }

  .cart-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .acciones-finales {
    flex-direction: column;
  }
}
</style>