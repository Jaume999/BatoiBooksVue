<template>
  <section class="add-book">
    <h3>Añadir libro:</h3>
    <form @submit.prevent="handleSubmit">
      <div class="field">
        <label>Módulo:</label>
        <select v-model="form.idModule">
          <option v-for="m in store.modules" :key="m.code" :value="m.code">
            {{ m.cliteral }}
          </option>
        </select>
      </div>
      
      <div class="field"><label>Editorial:</label><input v-model="form.publisher"></div>
      <div class="field"><label>Precio:</label><input type="number" step="0.01" v-model.number="form.price"></div>
      <div class="field"><label>Páginas:</label><input type="number" v-model.number="form.pages"></div>
      
      <div class="field">
        <label>Estado:</label>
        <div class="radios">
          <input type="radio" value="new" v-model="form.status"> Nuevo
          <input type="radio" value="good" v-model="form.status"> Bueno
          <input type="radio" value="bad" v-model="form.status"> Malo
        </div>
      </div>
      
      <button type="submit" class="btn-submit">Añadir</button>
    </form>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useBookStore } from '@/stores/bookStore';

const store = useBookStore();
const form = ref({
  idModule: '0612',
  publisher: '',
  price: 0,
  pages: 0,
  status: 'good',
  soldDate: '',
  photo: '',
  comments: '',
  idUser: 2
});

const handleSubmit = async () => {
  await store.addBook({ ...form.value });
  // Limpiar formulario tras añadir
  form.value.publisher = '';
  form.value.price = 0;
  form.value.pages = 0;
};
</script>

<style scoped>
.add-book { margin-top: 30px; }
.field { margin-bottom: 10px; display: flex; align-items: center; }
.field label { width: 100px; }
.radios { display: flex; gap: 10px; }
.btn-submit { margin-top: 10px; padding: 5px 15px; cursor: pointer; }
</style>