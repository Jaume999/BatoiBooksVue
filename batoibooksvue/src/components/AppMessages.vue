<template>
  <div class="messages-container">
    <div v-for="msg in store.messages" :key="msg.id" class="alert-info">
      {{ msg.text }}
      <button @click="store.removeMessage(msg.id)" class="close-btn">x</button>
    </div>
  </div>
</template>

<script setup>
import { useBookStore } from '@/stores/bookStore';
const store = useBookStore();
</script>

<style scoped>
.alert-info {
  background-color: #d1eeee;
  color: #2b7a7a;
  padding: 8px 15px;
  border: 1px solid #add8e6;
  margin: 10px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9em;
}
.close-btn { border: 1px solid #999; cursor: pointer; background: #eee; padding: 0 4px; }
</style>