<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ChevronRight } from '@lucide/vue'
import { api } from '@/api'
import { useAsync } from '@/composables/useAsync'
import { usePageTitle } from '@/composables/usePageTitle'
import ProductCard from '@/components/catalog/ProductCard.vue'
import StateBlock from '@/components/common/StateBlock.vue'
import NotFoundPage from './NotFoundPage.vue'

const { t } = useI18n()
const route = useRoute()
const slug = () => route.params.slug

const category = useAsync(() => api.category(slug()), slug)
const products = useAsync(() => api.products({ category: slug(), per_page: 50 }), slug)

const title = computed(() => category.data.value?.data.name)
usePageTitle(title)
</script>

<template>
  <NotFoundPage v-if="category.error.value?.status === 404" />

  <div v-else class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <nav class="flex items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400" aria-label="Breadcrumb">
      <RouterLink to="/catalog" class="hover:text-maroon-700 dark:hover:text-saffron-400">{{ t('catalog.back') }}</RouterLink>
      <ChevronRight class="size-4" aria-hidden="true" />
      <span class="font-semibold text-stone-800 dark:text-stone-200">{{ title }}</span>
    </nav>

    <template v-if="category.data.value">
      <h1 class="mt-4 text-3xl font-semibold text-maroon-900 sm:text-4xl dark:text-white">{{ category.data.value.data.name }}</h1>
      <p v-if="category.data.value.data.description" class="mt-3 max-w-2xl text-lg text-stone-600 dark:text-stone-300">
        {{ category.data.value.data.description }}
      </p>
    </template>

    <div class="mt-10">
      <StateBlock :loading="products.loading.value || category.loading.value" :error="products.error.value || category.error.value"
        :skeletons="4" @retry="() => { products.reload(); category.reload() }" />
      <div v-if="products.data.value && !products.loading.value && !category.error.value" class="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        <ProductCard v-for="product in products.data.value.data" :key="product.id" :product="product" />
      </div>
      <p v-if="products.data.value && !products.data.value.data.length" class="py-16 text-center text-stone-500">{{ t('catalog.empty') }}</p>
    </div>
  </div>
</template>
