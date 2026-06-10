<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import axios from 'axios'

const props = defineProps({
  pedidoId: {
    type: Number,
    required: true,
  },
})

const emailListo = ref(false)
const estado = ref('procesando')

let intervalo = null

const consultarPedido = async () => {
  const respuesta = await axios.get(
    `http://127.0.0.1:8000/api/pedidos/${props.pedidoId}`
  )

  estado.value = respuesta.data.estado
  emailListo.value = !!respuesta.data.email_enviado_at

  if (emailListo.value) {
    clearInterval(intervalo)
  }
}

onMounted(() => {
  consultarPedido()

  intervalo = setInterval(() => {
    consultarPedido()
  }, 3000)
})

onUnmounted(() => {
  clearInterval(intervalo)
})
</script>

<template>
  <div v-if="!emailListo" class="estado procesando">
    Procesando tu pedido... ⏳
  </div>

  <div v-else class="estado listo">
    ¡Pedido confirmado! Revisa tu correo. ✅
  </div>
</template>

<style scoped>
.estado {
  padding: 18px;
  border-radius: 16px;
  font-weight: bold;
  margin-bottom: 20px;
}

.procesando {
  background: #fef3c7;
  color: #92400e;
}

.listo {
  background: #dcfce7;
  color: #166534;
}
</style>