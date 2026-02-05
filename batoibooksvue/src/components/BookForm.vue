<template>
  <section class="add-book">
    <h3>{{ isEditing ? 'Editar libro' : 'Añadir libro' }}:</h3>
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
      
      <button type="submit" class="btn-submit">{{ isEditing ? 'Modificar' : 'Añadir' }}</button>
      <button type="button" @click="handleReset" style="margin-left: 10px;">Reset</button>
    </form>
  </section>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useBookStore } from '@/stores/bookStore';
import { useRoute, useRouter } from 'vue-router';

const store = useBookStore();
const route = useRoute();
const router = useRouter();

const isEditing = computed(() => !!route.params.id);

const defaultForm = {
  idModule: '0612', publisher: '', price: 0, pages: 0, status: 'good', idUser: 2
};

const form = ref({ ...defaultForm });

const loadForm = () => {
  if (isEditing.value) {
    const libro = store.getBookById(route.params.id);
    if (libro) form.value = { ...libro };
  } else {
    form.value = { ...defaultForm };
  }
};

onMounted(() => loadForm());
watch(() => route.params.id, () => loadForm());

const handleSubmit = async () => {
  if (isEditing.value) {
    await store.updateBook({ ...form.value });
  } else {
    await store.addBook({ ...form.value });
  }
  router.push('/');
};

const handleReset = () => loadForm();
</script>

<style scoped>
.add-book { margin-top: 30px; background-color: white; }
.field { margin-bottom: 10px; display: flex; align-items: center; }
.field label { width: 100px; }
.radios { display: flex; gap: 10px; }
.btn-submit { margin-top: 10px; padding: 5px 15px; cursor: pointer; }
</style>