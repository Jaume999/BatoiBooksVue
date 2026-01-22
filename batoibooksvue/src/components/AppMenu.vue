<template>
  <nav class="main-menu">
    <ul>
      <li><a>Ver Libros</a></li>
      <li><a>Añadir Libro</a></li>
      <li><a>Acerca de...</a></li>
    </ul>
  </nav>
</template>

<script setup>
</script>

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

.main-menu a:hover {
  text-decoration: underline;
}

.router-link-active {
  color: #000;
  text-decoration: underline;
}
</style>