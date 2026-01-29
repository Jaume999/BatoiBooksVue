import { defineStore } from 'pinia';
import api from '@/services/api';

export const useBookStore = defineStore('bookStore', {
  state: () => ({
    books: [],
    modules: [],
    messages: []
  }),
  getters: {
    totalBooks: (state) => state.books.length,
    totalPrice: (state) => state.books.reduce((acc, b) => acc + (Number(b.price) || 0), 0).toFixed(2),
    getModuleTitle: (state) => (idModule) => {
      const mod = state.modules.find(m => m.code === idModule);
      return mod ? mod.cliteral : `Módulo ${idModule}`;
    },
    // Getter para buscar un libro por su ID
    getBookById: (state) => (id) => {
      return state.books.find(b => b.id == id);
    }
  },
  actions: {
    async fetchBooks() {
      try {
        const [booksRes, modulesRes] = await Promise.all([
          api.get('/books'),
          api.get('/modules')
        ]);
        this.books = booksRes.data;
        this.modules = modulesRes.data;
      } catch (e) {
        this.addMessage("Error fetching data", "error");
      }
    },
    async addBook(book) {
      try {
        const response = await api.post('/books', book);
        this.books.push(response.data);
        this.addMessage("Libro añadido correctamente", "success");
      } catch (e) {
        this.addMessage("Error al añadir libro", "error");
      }
    },
    async updateBook(book) {
      try {
        await api.put(`/books/${book.id}`, book);
        const index = this.books.findIndex(b => b.id === book.id);
        if (index !== -1) this.books[index] = book;
        this.addMessage("Libro actualizado correctamente", "success");
      } catch (e) {
        this.addMessage("Error al actualizar libro", "error");
      }
    },
    async deleteBook(id) {
      const book = this.books.find(b => b.id === id);
      if (confirm(`¿Deseas borrar el libro con ID: ${id}?`)) {
        try {
          await api.delete(`/books/${id}`);
          this.books = this.books.filter(b => b.id !== id);
          this.addMessage("Libro eliminado", "info");
        } catch (e) {
          this.addMessage("Error al eliminar", "error");
        }
      }
    },
    addMessage(text, type) {
      this.messages.push({ id: Date.now(), text, type });
    },
    removeMessage(id) {
      this.messages = this.messages.filter(m => m.id !== id);
    }
  }
});