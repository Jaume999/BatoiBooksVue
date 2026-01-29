import { createRouter, createWebHistory } from 'vue-router'
import BooksList from '../components/BooksList.vue'
import AppAbout from '../components/AppAbout.vue'
import BookForm from '../components/BookForm.vue'
import BooksCart from '../components/BooksCart.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: BooksList
    },
    {
      path: '/nuevo',
      name: 'new-book',
      component: BookForm
    },
    {
      path: '/editar/:id',
      name: 'edit-book',
      component: BookForm
    },
    {
      path: '/carrito',
      name: 'cart',
      component: BooksCart
    },
    {
      path: '/about',
      name: 'about',
      component: AppAbout
    }
  ]
})

export default router