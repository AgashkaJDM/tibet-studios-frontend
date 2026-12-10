<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ArrowRight, Phone } from '@lucide/vue'
import { api } from '@/api'
import { site } from '@/config/site'
import { useAsync } from '@/composables/useAsync'
import { usePageTitle } from '@/composables/usePageTitle'
import CategoryCard from '@/components/catalog/CategoryCard.vue'
import ProductCard from '@/components/catalog/ProductCard.vue'
import HomeBanner from '@/components/home/HomeBanner.vue'
import GlassFeatures from '@/components/home/GlassFeatures.vue'
import StateBlock from '@/components/common/StateBlock.vue'

const { t } = useI18n()
usePageTitle(() => '')

const categories = useAsync(() => api.categories())
const featured = useAsync(() => api.products({ featured: 1, per_page: 8 }))

const banners = useAsync(() => api.banners())
const hasBanner = () => !!banners.data.value?.data.length
</script>

<template>
  <!-- Banner (from the admin panel) -->
  <div v-if="banners.loading.value" class="mx-auto max-w-7xl px-4 pt-6 sm:px-6" aria-hidden="true">
    <div class="aspect-16/9 animate-pulse rounded-3xl bg-stone-200 sm:aspect-16/7 sm:rounded-4xl dark:bg-ink-soft"></div>
  </div>
  <HomeBanner v-else-if="hasBanner()" :banners="banners.data.value.data" />

  <!-- Three glass cards -->
  <GlassFeatures />

  <!-- Intro -->
  <section class="mx-auto max-w-7xl px-4 pt-10 pb-4 text-center sm:px-6">
    <h1 class="sr-only">{{ t('hero.title') }}</h1>
    <p class="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-300">{{ t('hero.text') }}</p>
    <div class="mt-7 flex flex-wrap justify-center gap-3">
      <RouterLink to="/catalog"
        class="inline-flex items-center gap-2 rounded-full bg-maroon-700 px-6 py-3 font-semibold text-white shadow-lg shadow-maroon-900/20 transition-colors hover:bg-maroon-800">
        {{ t('hero.browse') }} <ArrowRight class="size-4" aria-hidden="true" />
      </RouterLink>
      <RouterLink to="/contacts"
        class="inline-flex items-center rounded-full glass px-6 py-3 font-semibold text-maroon-800 transition-colors hover:bg-white/70 dark:text-white dark:hover:bg-white/15">
        {{ t('hero.contact') }}
      </RouterLink>
    </div>
  </section>

  <!-- Categories -->
  <section id="categories" class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
    <div class="mb-8 max-w-2xl">
      <h2 class="text-2xl font-semibold text-maroon-900 sm:text-3xl dark:text-white">{{ t('home.categoriesTitle') }}</h2>
      <p class="mt-2 text-stone-600 dark:text-stone-400">{{ t('home.categoriesText') }}</p>
    </div>
    <StateBlock :loading="categories.loading.value" :error="categories.error.value" :skeletons="6" @retry="categories.reload" />
    <div v-if="categories.data.value && !categories.loading.value" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <CategoryCard v-for="category in categories.data.value.data" :key="category.id" :category="category" />
    </div>
  </section>

  <!-- Featured products -->
  <section v-if="featured.loading.value || featured.error.value || featured.data.value?.data.length" class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
    <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div class="max-w-2xl">
        <h2 class="text-2xl font-semibold text-maroon-900 sm:text-3xl dark:text-white">{{ t('home.featuredTitle') }}</h2>
        <p class="mt-2 text-stone-600 dark:text-stone-400">{{ t('home.featuredText') }}</p>
      </div>
      <RouterLink to="/catalog" class="inline-flex items-center gap-1.5 text-sm font-bold text-maroon-700 hover:underline dark:text-saffron-400">
        {{ t('catalog.viewAll') }} <ArrowRight class="size-4" aria-hidden="true" />
      </RouterLink>
    </div>
    <StateBlock :loading="featured.loading.value" :error="featured.error.value" :skeletons="4" @retry="featured.reload" />
    <div v-if="featured.data.value && !featured.loading.value" class="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
      <ProductCard v-for="product in featured.data.value.data" :key="product.id" :product="product" />
    </div>
  </section>

  <!-- Call to action -->
  <section class="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
    <div class="relative overflow-hidden rounded-4xl bg-maroon-800 px-6 py-12 text-center sm:px-12">
      <div class="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-saffron-400/20 blur-2xl"></div>
      <h2 class="relative text-2xl font-semibold text-white sm:text-3xl">{{ t('home.ctaTitle') }}</h2>
      <p class="relative mx-auto mt-3 max-w-xl text-maroon-100">{{ t('home.ctaText') }}</p>
      <div class="relative mt-7 flex flex-wrap justify-center gap-3">
        <a :href="`tel:${site.phone.replace(/[^+\d]/g, '')}`"
          class="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-6 py-3 font-bold text-maroon-950 hover:bg-saffron-300">
          <Phone class="size-4" aria-hidden="true" /> {{ site.phone }}
        </a>
        <RouterLink to="/contacts"
          class="inline-flex items-center rounded-full border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10">
          {{ t('nav.contacts') }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>
