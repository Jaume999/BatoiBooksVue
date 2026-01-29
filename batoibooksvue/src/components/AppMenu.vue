<template>
  <nav class="main-menu">
    <ul>
      <li><RouterLink to="/">Ver Libros</RouterLink></li>
      <li><RouterLink to="/nuevo">Nuevo Libro</RouterLink></li>
      <li><RouterLink to="/carrito">Ver carrito</RouterLink></li>
      <li><RouterLink to="/about">Acerca de...</RouterLink></li>
    </ul>
  </nav>
</template>

<style scoped>
.main-menu ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 20px;
  margin: 10px 0;
}
.main-menu a {
  text-decoration: none;
  color: #6200ee;
  font-weight: bold;
}
/* Clase automática de Vue Router para el enlace activo */
.router-link-active {
  color: #000 !important;
  text-decoration: underline !important;
}
</style>