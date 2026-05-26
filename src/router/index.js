import { createRouter, createWebHistory } from 'vue-router'

const isAuthenticated = () => {
  return localStorage.getItem('token')
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      component: () => import('../views/HomeView.vue'),
    },

    {
      path: '/catalogo',
      component: () => import('../views/CatalogoView.vue'),
    },

    {
      path: '/catalogo/:id',
      component: () => import('../views/ProductoDetalle.vue'),
      props: true,
    },

    {
      path: '/carrito',
      component: () => import('../views/CartView.vue'),
    },

    {
      path: '/login',
      component: () => import('../views/LoginView.vue'),
    },

    {
      path: '/admin',
      component: () => import('../layouts/AdminLayout.vue'),
      meta: { requiresAuth: false },

      children: [
        {
          path: '',
          component: () => import('../views/admin/Dashboard.vue'),
        },

        {
          path: 'productos',
          component: () => import('../views/admin/Productos.vue'),
        },

        {
          path: 'nuevo',
          component: () => import('../views/admin/NuevoProducto.vue'),
        },

        {
          path: 'editar/:id',
          component: () => import('../views/admin/EditarProducto.vue'),
          props: true,
        },
      ],
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/NotFound.vue'),
    },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    return '/login'
  }
})

export default router