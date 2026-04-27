import { createRouter, createWebHistory } from 'vue-router'
import ConversorPage from '../pages/ConversorPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Conversor',
      component: ConversorPage
    }
    ],
})

export default router
