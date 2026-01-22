<template>
  <div class="container">
    <header>
      <h1>BatoiBooks</h1>
    </header>

    <AppMenu />
    <AppMessages />

    <!-- El router-view es donde aparecerá el listado de libros -->
    <router-view></router-view>

    <hr>
    <BookForm />
    <BooksCart />
    <AppAbout />
  </div>
</template>

<script setup>
import AppMenu from './components/AppMenu.vue';
import AppMessages from './components/AppMessages.vue';
import BookForm from './components/BookForm.vue';
import BooksCart from './components/BooksCart.vue';
import AppAbout from './components/AppAbout.vue';
</script>

<style>
/* Tu CSS de Javascript aquí */
body {
  background-color: white; /* Forzamos fondo blanco */
  color: black;
  margin: 0;
  padding: 20px;
  font-family: sans-serif;
}
.container {
  max-width: 1000px;
  margin: auto;
}
</style>