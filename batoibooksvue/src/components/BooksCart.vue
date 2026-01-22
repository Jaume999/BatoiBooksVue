<template>
  <section class="cart">
    <h3>Carrito de la compra</h3>
    <!-- Si el carrito está vacío -->
    <p v-if="cartItems.length === 0">No hay libros en el carrito.</p>
    
    <!-- Lista de títulos (según el enunciado) -->
    <ul v-else>
      <li v-for="item in cartItems" :key="item.id">
        {{ item.title }}
      </li>
    </ul>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const cartItems = ref([
  { id: 1, title: 'Ejemplo de libro en carrito' }
]);
</script>

<style scoped>
.cart {
  border: 1px solid #ccc;
  padding: 10px;
  margin-top: 20px;
  background-color: #f0f0f0;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  padding: 5px 0;
  border-bottom: 1px dashed #999;
}
</style>