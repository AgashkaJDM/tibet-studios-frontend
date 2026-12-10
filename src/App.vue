<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/layouts/Navbar.vue'
import Footer from './components/layouts/Footer.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <Navbar />
    <main class="flex-1">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>
