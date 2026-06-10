<script setup>
defineProps({
  producto: {
    type: Object,
    required: true,
  },
})

defineEmits([
  'agregar-carrito',
])
</script>

<template>
  <div class="card">

    <h3>
      {{ producto.nombre }}
    </h3>

    <p>
      ${{ producto.precio }}
    </p>

    <small>
      Stock: {{ producto.stock }}
    </small>

    <button
      data-test="btn-agregar"
      @click="$emit('agregar-carrito', producto)"
    >
      Agregar al carrito
    </button>

  </div>
</template>

<style scoped>
.card {
  background: white;
  padding: 20px;
  border-radius: 18px;
  box-shadow: 0 10px 20px rgba(0,0,0,.08);
}

button {
  margin-top: 12px;
}
</style>