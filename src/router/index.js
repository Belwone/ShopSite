import { createRouter, createWebHistory } from 'vue-router'

// Импортируем ваши будущие полноценные страницы
import MainPage from '@/components/MainPage.vue'
import CategoryPage from '@/components/CategoryPage.vue'
import ProductPage from '@/components/ProductPage.vue'
import CartPage from '@/components/CartPage.vue'
import LogIn from '@/components/LogIn.vue'
import Stores from '@/components/Stores.vue'
import GiftCards from '@/components/GiftCards.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: MainPage
  },
  {
    path: '/catalog/:gender/:category',
    name: 'category',
    component: CategoryPage,
    props: true 
  },
  {
    path: '/product/:id', 
    name: 'product',
    component: ProductPage,
    props: true 
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartPage
  },
  {
    path: '/login',
    name: 'login',
    component: LogIn
  },
  {
    path: '/stores',
    name: 'stores',
    component: Stores
  },
  {
    path: '/giftcards',
    name: 'giftcards',
    component: GiftCards
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router