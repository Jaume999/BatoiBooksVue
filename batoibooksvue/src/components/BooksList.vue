<template>
  <div class="list-container">
    <div class="books-grid">
      <BookItem v-for="book in store.books" :key="book.id" :book="book" />
    </div>
    <div class="summary">
      <p>Total de libros: {{ store.totalBooks }}</p>
      <p>Importe total: {{ store.totalPrice }} €</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useBookStore } from '@/stores/bookStore';
import BookItem from './BookItem.vue';

const store = useBookStore();
onMounted(() => {
  if (store.books.length === 0) store.fetchBooks();
});
</script>

<style scoped>
.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 15px;
  margin-top: 20px;
}
.summary { margin-top: 30px; border-top: 1px solid #ccc; padding-top: 10px; }
</style>