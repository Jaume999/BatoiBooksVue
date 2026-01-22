import { createRouter, createWebHistory } from 'vue-router'
import BooksList from '../components/BooksList.vue'
import AppAbout from '../components/AppAbout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: BooksList
    },
    {
      path: '/about',
      name: 'about',
      component: AppAbout
    }
  ]
})

export default router