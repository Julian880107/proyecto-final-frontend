<script setup>
import { useCarritoStore } from '../stores/carrito'

const carrito = useCarritoStore()
</script>

<template>
  <RouterLink to="/carrito" class="cart-link">
    🛒 Carrito

    <span v-if="carrito.totalItems > 0" class="badge">
      {{ carrito.totalItems }}
    </span>
  </RouterLink>
</template>

<style scoped>
.cart-link {
  position: relative;
  display: inline-block;
  margin-left: 10px;
}

.badge {
  background: red;
  color: white;
  border-radius: 50%;
  padding: 3px 8px;
  font-size: 12px;
  margin-left: 5px;
}
</style>