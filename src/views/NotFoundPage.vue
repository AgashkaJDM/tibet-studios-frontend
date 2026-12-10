<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'

const { t } = useI18n()
usePageTitle(() => t('state.notFound'))
</script>

<template>
  <div class="mx-auto max-w-xl px-4 py-24 text-center">
    <p class="font-display text-7xl font-semibold text-saffron-500">404</p>
    <h1 class="mt-4 text-2xl font-semibold text-maroon-900 dark:text-white">{{ t('state.notFound') }}</h1>
    <p class="mt-3 text-stone-600 dark:text-stone-400">{{ t('state.notFoundText') }}</p>
    <RouterLink to="/" class="mt-8 inline-flex rounded-full bg-maroon-700 px-6 py-3 font-semibold text-white hover:bg-maroon-800">
      {{ t('state.home') }}
    </RouterLink>
  </div>
</template>
