<script setup>
</script>

<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="brand">
        <span class="logo">⚙️</span>
        <div>
          <h2>Panel Admin</h2>
          <p>Gestión de tienda</p>
        </div>
      </div>

      <nav>
        <RouterLink to="/admin">📊 Dashboard</RouterLink>
        <RouterLink to="/admin/productos">📦 Productos</RouterLink>
        <RouterLink to="/admin/nuevo">➕ Nuevo Producto</RouterLink>
        <RouterLink to="/">🏠 Volver al inicio</RouterLink>
      </nav>
    </aside>

    <main class="contenido">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: #f1f5f9;
}

.sidebar {
  width: 280px;
  background: linear-gradient(180deg, #0f172a, #115e59);
  color: white;
  padding: 28px 22px;
  box-shadow: 8px 0 25px rgba(15, 23, 42, 0.18);
}

.brand {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 35px;
}

.logo {
  font-size: 34px;
}

.brand h2 {
  margin: 0;
}

.brand p {
  margin: 4px 0 0;
  color: #cbd5e1;
  font-size: 14px;
}

.sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sidebar a {
  color: white;
  text-decoration: none;
  padding: 13px 15px;
  border-radius: 14px;
  transition: 0.2s;
}

.sidebar a:hover,
.sidebar a.router-link-exact-active {
  background: rgba(255, 255, 255, 0.16);
}

.contenido {
  flex: 1;
  padding: 35px;
}

@media (max-width: 768px) {
  .admin-layout {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
  }
}
</style>