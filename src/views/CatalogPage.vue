<script setup>
import { ref, computed, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Search, ChevronLeft, ChevronRight } from '@lucide/vue'
import { api } from '@/api'
import { useAsync } from '@/composables/useAsync'
import { usePageTitle } from '@/composables/usePageTitle'
import ProductCard from '@/components/catalog/ProductCard.vue'
import StateBlock from '@/components/common/StateBlock.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

usePageTitle(() => t('catalog.title'))

const category = computed(() => route.query.category || '')
const page = computed(() => Number(route.query.page) || 1)
const search = ref(String(route.query.q || ''))
const query = computed(() => String(route.query.q || ''))

const categories = useAsync(() => api.categories())
const products = useAsync(
  () => api.products({ category: category.value, q: query.value, page: page.value, per_page: 12 }),
  () => route.fullPath,
)

function setQuery(changes) {
  router.replace({ path: '/catalog', query: { ...route.query, page: undefined, ...changes } })
}

// Search while typing (after a short pause)
let timer
watch(search, (value) => {
  clearTimeout(timer)
  timer = setTimeout(() => setQuery({ q: value.trim() || undefined }), 350)
})

function goToPage(number) {
  router.push({ path: '/catalog', query: { ...route.query, page: number > 1 ? number : undefined } })
}

const meta = computed(() => products.data.value?.meta)
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <h1 class="text-3xl font-semibold text-maroon-900 sm:text-4xl dark:text-white">{{ t('catalog.title') }}</h1>

    <div class="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex flex-wrap gap-2">
        <button type="button" @click="setQuery({ category: undefined })"
          class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors"
          :class="!category ? 'bg-maroon-700 text-white' : 'glass text-stone-700 hover:bg-white/70 dark:text-stone-300 dark:hover:bg-white/15'">
          {{ t('catalog.all') }}
        </button>
        <button v-for="item in categories.data.value?.data" :key="item.id" type="button" @click="setQuery({ category: item.slug })"
          class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors"
          :class="category === item.slug ? 'bg-maroon-700 text-white' : 'glass text-stone-700 hover:bg-white/70 dark:text-stone-300 dark:hover:bg-white/15'">
          {{ item.name }}
        </button>
      </div>

      <label class="relative block w-full lg:w-72">
        <span class="sr-only">{{ t('catalog.search') }}</span>
        <Search class="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400" aria-hidden="true" />
        <input v-model="search" type="search" :placeholder="t('catalog.search')"
          class="w-full rounded-full glass py-2.5 pr-4 pl-10 text-sm outline-none focus:ring-2 focus:ring-maroon-500/30 dark:text-white" />
      </label>
    </div>

    <div class="mt-8">
      <StateBlock :loading="products.loading.value" :error="products.error.value" :skeletons="8" @retry="products.reload" />

      <template v-if="products.data.value && !products.loading.value">
        <p v-if="!products.data.value.data.length" class="py-16 text-center text-stone-500">{{ t('catalog.empty') }}</p>
        <div v-else class="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          <ProductCard v-for="product in products.data.value.data" :key="product.id" :product="product" />
        </div>

        <nav v-if="meta && meta.last_page > 1" class="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
          <button type="button" :disabled="meta.current_page <= 1" @click="goToPage(meta.current_page - 1)" :aria-label="t('catalog.prev')"
            class="flex size-10 cursor-pointer items-center justify-center rounded-full glass enabled:hover:bg-white/70 disabled:cursor-not-allowed disabled:opacity-40 dark:enabled:hover:bg-white/15">
            <ChevronLeft class="size-5" aria-hidden="true" />
          </button>
          <button v-for="n in meta.last_page" :key="n" type="button" @click="goToPage(n)" :aria-current="n === meta.current_page ? 'page' : undefined"
            class="size-10 cursor-pointer rounded-full text-sm font-bold"
            :class="n === meta.current_page ? 'bg-maroon-700 text-white' : 'glass hover:bg-white/70 dark:hover:bg-white/15'">
            {{ n }}
          </button>
          <button type="button" :disabled="meta.current_page >= meta.last_page" @click="goToPage(meta.current_page + 1)" :aria-label="t('catalog.next')"
            class="flex size-10 cursor-pointer items-center justify-center rounded-full glass enabled:hover:bg-white/70 disabled:cursor-not-allowed disabled:opacity-40 dark:enabled:hover:bg-white/15">
            <ChevronRight class="size-5" aria-hidden="true" />
          </button>
        </nav>
      </template>
    </div>
  </div>
</template>
