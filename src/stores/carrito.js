import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('carrito') || '[]'),
  }),

  getters: {
    totalItems: (state) =>
      state.items.reduce((suma, item) => suma + item.cantidad, 0),

    totalPrecio: (state) =>
      state.items.reduce(
        (suma, item) => suma + item.precio * item.cantidad,
        0,
      ),

    cantidadDeProducto: (state) => (id) =>
      state.items.find((item) => item.id === id)?.cantidad || 0,
  },

  actions: {
    agregar(producto) {
      const existe = this.items.find((item) => item.id === producto.id)

      if (existe) {
        existe.cantidad++
      } else {
        this.items.push({
          ...producto,
          cantidad: 1,
        })
      }

      localStorage.setItem('carrito', JSON.stringify(this.items))
    },

    quitar(id) {
      this.items = this.items.filter((item) => item.id !== id)

      localStorage.setItem('carrito', JSON.stringify(this.items))
    },

    cambiarCantidad(id, cantidad) {
      const producto = this.items.find((item) => item.id === id)

      if (!producto) return

      producto.cantidad = cantidad

      if (producto.cantidad <= 0) {
        this.quitar(id)
      }

      localStorage.setItem('carrito', JSON.stringify(this.items))
    },

    vaciar() {
      this.items = []

      localStorage.removeItem('carrito')
    },
  },
})