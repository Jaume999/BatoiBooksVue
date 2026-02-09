<template>
  <section class="add-book">
    <h3>{{ isEditing ? 'Editar libro' : 'Añadir libro' }}:</h3>
    
    <!-- Usamos el componente Form de vee-validate -->
    <Form :validation-schema="schema" @submit="handleSubmit" v-slot="{ errors }">
      
      <!-- Módulo -->
      <div class="field">
        <label>Módulo:</label>
        <Field name="idModule" as="select" v-model="form.idModule">
          <option value="">Selecciona un módulo</option>
          <option v-for="m in store.modules" :key="m.code" :value="m.code">
            {{ m.cliteral }}
          </option>
        </Field>
        <ErrorMessage name="idModule" class="error" />
      </div>
      
      <!-- Editorial -->
      <div class="field">
        <label>Editorial:</label>
        <Field name="publisher" v-model="form.publisher" />
        <ErrorMessage name="publisher" class="error" />
      </div>

      <!-- Precio -->
      <div class="field">
        <label>Precio:</label>
        <Field name="price" type="number" step="0.01" v-model.number="form.price" />
        <ErrorMessage name="price" class="error" />
      </div>

      <!-- Páginas -->
      <div class="field">
        <label>Páginas:</label>
        <Field name="pages" type="number" v-model.number="form.pages" />
        <ErrorMessage name="pages" class="error" />
      </div>
      
      <!-- Estado -->
      <div class="field">
        <label>Estado:</label>
        <div class="radios">
          <Field name="status" type="radio" value="new" v-model="form.status" /> Nuevo
          <Field name="status" type="radio" value="good" v-model="form.status" /> Bueno
          <Field name="status" type="radio" value="bad" v-model="form.status" /> Malo
        </div>
        <ErrorMessage name="status" class="error" />
      </div>
      
      <div class="buttons">
        <button type="submit" class="btn-submit">
          {{ isEditing ? 'Modificar' : 'Añadir' }}
        </button>
        <button type="button" @click="handleReset" class="btn-reset">Reset</button>
      </div>

      <p v-if="duplicateError" class="error">{{ duplicateError }}</p>
    </Form>
  </section>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useBookStore } from '@/stores/bookStore';
import { useRoute, useRouter } from 'vue-router';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

const store = useBookStore();
const route = useRoute();
const router = useRouter();

const duplicateError = ref('');
const isEditing = computed(() => !!route.params.id);

const schema = yup.object({
  idModule: yup.string().required('El módulo es obligatorio'),
  publisher: yup.string().required('La editorial es obligatoria'),
  price: yup.number()
    .typeError('Debe ser un número')
    .required('El precio es obligatorio')
    .min(0, 'El precio no puede ser negativo'),
  pages: yup.number()
    .typeError('Debe ser un número')
    .integer('Debe ser un número entero')
    .required('Las páginas son obligatorias')
    .min(0, 'No puede ser negativo'),
  status: yup.string().required('El estado es obligatorio')
});

const defaultForm = {
  idModule: '', publisher: '', price: 0, pages: 0, status: 'good', idUser: 2
};

const form = ref({ ...defaultForm });

const loadForm = () => {
  duplicateError.value = '';
  if (isEditing.value) {
    const libro = store.getBookById(route.params.id);
    if (libro) form.value = { ...libro };
  } else {
    form.value = { ...defaultForm };
  }
};

onMounted(() => loadForm());
watch(() => route.params.id, () => loadForm());

const handleSubmit = async (values) => {
  duplicateError.value = '';

  if (!isEditing.value) {
    const exists = store.books.some(b => b.idModule === form.value.idModule);
    if (exists) {
      duplicateError.value = "Ya tienes un libro registrado para este módulo.";
      return;
    }
  }

  if (isEditing.value) {
    await store.updateBook({ ...form.value });
  } else {
    await store.addBook({ ...form.value });
  }
  router.push('/');
};

const handleReset = () => {
  loadForm();
};
</script>

<style scoped>
.add-book { margin-top: 30px; background-color: white; padding: 20px; border-radius: 8px; }
.field { margin-bottom: 15px; display: flex; flex-direction: column; align-items: flex-start; }
.field label { width: 100px; font-weight: bold; margin-bottom: 5px; }
.radios { display: flex; gap: 10px; align-items: center; }
.btn-submit { margin-top: 10px; padding: 5px 15px; cursor: pointer; background-color: #4CAF50; color: white; border: none; }
.btn-reset { margin-left: 10px; padding: 5px 15px; cursor: pointer; }

.error {
  color: red;
  font-size: 0.8rem;
  margin-top: 4px;
}
input, select {
  padding: 5px;
  width: 100%;
  max-width: 300px;
}
</style>