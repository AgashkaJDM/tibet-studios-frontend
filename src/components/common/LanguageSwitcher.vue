<script setup>
import { useI18n } from 'vue-i18n'
import { LOCALES, setLocale } from '@/i18n'

const { locale, t } = useI18n()
</script>

<template>
  <div role="group" :aria-label="t('nav.language')"
    class="inline-flex rounded-full glass p-0.5 text-xs font-bold">
    <button v-for="item in LOCALES" :key="item.code" type="button" :title="item.name" :aria-pressed="locale === item.code"
      @click="setLocale(item.code)"
      class="min-w-9 cursor-pointer rounded-full px-2.5 py-1.5 transition-colors"
      :class="locale === item.code
        ? 'bg-maroon-700 text-white'
        : 'text-stone-600 hover:text-maroon-700 dark:text-stone-300 dark:hover:text-saffron-400'">
      {{ item.label }}
    </button>
  </div>
</template>
