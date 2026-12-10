<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from '@lucide/vue'
import SafeImage from '../common/SafeImage.vue'

defineProps({ category: { type: Object, required: true } })
const { t } = useI18n()
</script>

<template>
  <RouterLink :to="`/category/${category.slug}`"
    class="group relative block overflow-hidden rounded-3xl bg-stone-200 shadow-sm ring-1 ring-black/5 dark:bg-ink-soft dark:ring-white/10">
    <SafeImage :src="category.cover_url" :alt="category.name"
      class="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div class="glass-dark absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl p-3 pl-4">
      <div>
        <h3 class="font-display text-lg leading-tight font-semibold text-white">{{ category.name }}</h3>
        <p v-if="category.products_count !== undefined" class="mt-1 text-xs font-semibold text-saffron-300">
          {{ category.products_count }} {{ t('catalog.products') }}
        </p>
      </div>
      <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-saffron-400 text-maroon-950 transition-transform group-hover:rotate-45">
        <ArrowUpRight class="size-5" aria-hidden="true" />
      </span>
    </div>
  </RouterLink>
</template>
