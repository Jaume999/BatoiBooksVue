<template>
  <div class="book-card">
    <p class="small">Libro: {{ book.id }}</p>
    <!-- Usamos el getter del store para ver el nombre real -->
    <h3>{{ store.getModuleTitle(book.idModule) }} ({{ book.id }})</h3>
    
    <p><strong>{{ book.idModule }}</strong></p>
    <p>{{ book.publisher }}</p>
    <p>{{ book.pages }} páginas</p>
    <p>Estado: {{ book.status }}</p>
    <p>{{ book.soldDate ? 'Vendido el ' + book.soldDate : 'No vendido aún' }}</p>
    
    <p class="price">{{ book.price }} €</p>
    
    <div class="card-actions">
      <button class="icon-btn">🛒</button>
      <button class="icon-btn">✏️</button>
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
  display: flex;
  flex-direction: column;
  gap: 4px;
}
h3 { margin: 5px 0; font-size: 1.1em; color: #000; }
.small { font-size: 0.8em; margin: 0; }
.price { font-weight: bold; font-size: 1.2em; margin-top: 10px; }
.card-actions { display: flex; gap: 5px; margin-top: 10px; }
.icon-btn { background: white; border: 1px solid #333; cursor: pointer; padding: 4px 8px; }
</style>