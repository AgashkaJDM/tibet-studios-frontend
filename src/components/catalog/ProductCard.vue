<script setup>
import { RouterLink } from 'vue-router'
import SafeImage from '../common/SafeImage.vue'

defineProps({ product: { type: Object, required: true } })
</script>

<template>
  <RouterLink :to="`/product/${product.slug}`" class="group block">
    <div class="glass overflow-hidden rounded-2xl p-1.5">
      <SafeImage :src="product.cover_url" :alt="product.name"
        class="aspect-4/3 w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105" />
    </div>
    <h3 class="mt-3 font-sans text-base font-bold text-stone-900 group-hover:text-maroon-700 dark:text-white dark:group-hover:text-saffron-400">
      {{ product.name }}
    </h3>
    <p v-if="product.category" class="text-sm text-stone-500 dark:text-stone-400">{{ product.category.name }}</p>
  </RouterLink>
</template>
