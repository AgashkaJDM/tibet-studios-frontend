import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomePage.vue') },
  { path: '/catalog', name: 'catalog', component: () => import('@/views/CatalogPage.vue') },
  { path: '/category/:slug', name: 'category', component: () => import('@/views/CategoryPage.vue') },
  { path: '/product/:slug', name: 'product', component: () => import('@/views/ProductPage.vue') },
  { path: '/about', name: 'about', component: () => import('@/views/AboutPage.vue') },
  { path: '/contacts', name: 'contacts', component: () => import('@/views/ContactPage.vue') },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundPage.vue') },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})
