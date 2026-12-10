<script setup>
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'

const { t } = useI18n()
usePageTitle(() => t('about.title'))
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
    <h1 class="text-3xl text-maroon-900 sm:text-4xl dark:text-white">{{ t('about.title') }}</h1>
    <div class="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-stone-600 dark:text-stone-300">
      <p>{{ t('about.text1') }}</p>
      <p>{{ t('about.text2') }}</p>
    </div>
  </div>
</template>
