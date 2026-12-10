<script setup>
import { ref, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ChevronRight, MessageCircle, Maximize2 } from '@lucide/vue'
import { api, trackProductView } from '@/api'
import { useAsync } from '@/composables/useAsync'
import { usePageTitle } from '@/composables/usePageTitle'
import SafeImage from '@/components/common/SafeImage.vue'
import StateBlock from '@/components/common/StateBlock.vue'
import ProductCard from '@/components/catalog/ProductCard.vue'
import ImageLightbox from '@/components/catalog/ImageLightbox.vue'
import NotFoundPage from './NotFoundPage.vue'

const { t } = useI18n()
const route = useRoute()

const { data, loading, error, reload } = useAsync(() => api.product(route.params.slug), () => route.params.slug)

const product = computed(() => data.value?.data)
const related = computed(() => data.value?.related ?? [])
const images = computed(() => product.value?.images ?? [])

const active = ref(0)
const lightbox = ref(false)
watch(product, (value) => {
  active.value = 0
  lightbox.value = false
  if (value) trackProductView(value.slug)
})

usePageTitle(() => product.value?.name)
</script>

<template>
  <NotFoundPage v-if="error?.status === 404" />

  <div v-else class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <StateBlock :loading="loading && !product" :error="error" :skeletons="2" @retry="reload" />

    <template v-if="product">
      <nav class="flex flex-wrap items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400" aria-label="Breadcrumb">
        <RouterLink to="/catalog" class="hover:text-maroon-700 dark:hover:text-saffron-400">{{ t('catalog.back') }}</RouterLink>
        <ChevronRight class="size-4" aria-hidden="true" />
        <RouterLink :to="`/category/${product.category.slug}`" class="hover:text-maroon-700 dark:hover:text-saffron-400">
          {{ product.category.name }}
        </RouterLink>
        <ChevronRight class="size-4" aria-hidden="true" />
        <span class="font-semibold text-stone-800 dark:text-stone-200">{{ product.name }}</span>
      </nav>

      <div class="mt-8 grid gap-10 lg:grid-cols-5">
        <!-- Gallery -->
        <div class="lg:col-span-3">
          <button type="button" class="group relative block w-full cursor-zoom-in glass overflow-hidden rounded-3xl p-2"
            :aria-label="t('catalog.photo')" @click="images.length && (lightbox = true)">
            <SafeImage :src="images[active]?.url" :alt="product.name" eager class="aspect-4/3 w-full rounded-2xl object-cover" />
            <span class="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-maroon-800 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Maximize2 class="size-5" aria-hidden="true" />
            </span>
          </button>

          <div v-if="images.length > 1" class="mt-4 grid grid-cols-5 gap-3">
            <button v-for="(image, i) in images" :key="image.id" type="button" @click="active = i"
              :aria-label="`${t('catalog.photo')} ${i + 1}`" :aria-current="i === active"
              class="cursor-pointer overflow-hidden rounded-xl ring-2 transition"
              :class="i === active ? 'ring-maroon-600 dark:ring-saffron-400' : 'ring-transparent opacity-70 hover:opacity-100'">
              <SafeImage :src="image.url" alt="" class="aspect-4/3 w-full object-cover" />
            </button>
          </div>
        </div>

        <!-- Info -->
        <div class="lg:col-span-2">
          <RouterLink :to="`/category/${product.category.slug}`"
            class="inline-block rounded-full bg-saffron-100 px-3.5 py-1.5 text-xs font-bold tracking-widest text-maroon-800 uppercase dark:bg-saffron-500/15 dark:text-saffron-300">
            {{ product.category.name }}
          </RouterLink>
          <h1 class="mt-4 text-3xl leading-tight font-semibold text-maroon-900 sm:text-4xl dark:text-white">{{ product.name }}</h1>
          <p v-if="product.description" class="mt-5 text-lg leading-relaxed whitespace-pre-line text-stone-600 dark:text-stone-300">
            {{ product.description }}
          </p>

          <RouterLink to="/contacts"
            class="mt-8 inline-flex items-center gap-2 rounded-full bg-maroon-700 px-6 py-3 font-semibold text-white shadow-lg shadow-maroon-900/20 hover:bg-maroon-800">
            <MessageCircle class="size-5" aria-hidden="true" /> {{ t('catalog.askAbout') }}
          </RouterLink>
        </div>
      </div>

      <section v-if="related.length" class="mt-20">
        <h2 class="mb-8 text-2xl font-semibold text-maroon-900 dark:text-white">{{ t('catalog.related') }}</h2>
        <div class="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          <ProductCard v-for="item in related" :key="item.id" :product="item" />
        </div>
      </section>

      <ImageLightbox v-if="lightbox" :images="images" :index="active" :alt="product.name"
        @close="lightbox = false" @change="active = $event" />
    </template>
  </div>
</template>
