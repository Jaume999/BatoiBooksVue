<template>
  <div class="book-card">
    <p class="small">Libro: {{ book.id }}</p>
    <h3>{{ store.getModuleTitle(book.idModule) }} ({{ book.id }})</h3>
    <p><strong>{{ book.idModule }}</strong></p>
    <p>{{ book.publisher }}</p>
    <p>{{ book.pages }} páginas</p>
    <p>Estado: {{ book.status }}</p>
    <p class="price">{{ book.price }} €</p>
    
    <div class="card-actions">
      <button class="icon-btn">🛒</button>
      <button class="icon-btn" @click="$router.push(`/editar/${book.id}`)">✏️</button>
      <button class="icon-btn" @click="store.deleteBook(book.id)">🗑️</button>
    </div>
  </div>
</template>

<script setup>
import { useBookStore } from '@/stores/bookStore';
const props = defineProps(['book']);
const store = useBookStore();
</script>

<style scoped>
.book-card {
  background-color: #f8abbc;
  padding: 15px;
  border-radius: 2px;
  border: 1px solid #e91e63;
}
.price { font-weight: bold; font-size: 1.2em; }
.card-actions { display: flex; gap: 5px; margin-top: 10px; }
.icon-btn { background: white; border: 1px solid #333; cursor: pointer; padding: 4px 8px; }
</style>