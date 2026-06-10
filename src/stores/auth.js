import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: {
      name: 'Usuario de prueba',
      email: 'admin@gmail.com',
      rol: 'admin',
    },

    permisos: {
      crear: true,
      editar: true,
      eliminar: true,
    },
  }),

  actions: {
    async fetchUser() {
      // Simulación para la práctica 8
      this.cambiarRol(this.user.rol)
    },

    cambiarRol(rol) {
      this.user.rol = rol

      if (rol === 'admin') {
        this.permisos = {
          crear: true,
          editar: true,
          eliminar: true,
        }
      } else if (rol === 'editor') {
        this.permisos = {
          crear: true,
          editar: true,
          eliminar: false,
        }
      } else {
        this.permisos = {
          crear: false,
          editar: false,
          eliminar: false,
        }
      }
    },
  },
})