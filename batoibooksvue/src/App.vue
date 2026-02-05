<template>
  <div class="container">
    <header>
      <h1>BatoiBooks</h1>
    </header>

    <AppMenu />
    <AppMessages />

    <router-view></router-view>
  </div>
</template>

<script setup>
import AppMenu from './components/AppMenu.vue';
import AppMessages from './components/AppMessages.vue';
</script>

<style>
/* Forzamos el fondo blanco en toda la aplicación */
html, body {
  background-color: white !important;
  color: black !important;
  margin: 0;
  padding: 20px;
  font-family: sans-serif;
}

.container {
  max-width: 1000px;
  margin: auto;
  background-color: white;
}
</style>