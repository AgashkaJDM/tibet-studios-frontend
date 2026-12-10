<script setup>
// Loading skeleton / error message with a retry button.
import { useI18n } from 'vue-i18n'

defineProps({
  loading: Boolean,
  error: { type: [Object, null], default: null },
  skeletons: { type: Number, default: 4 },
})
defineEmits(['retry'])

const { t } = useI18n()
</script>

<template>
  <div v-if="error" class="rounded-2xl border border-maroon-200 bg-maroon-50 p-8 text-center dark:border-maroon-800 dark:bg-maroon-950/40">
    <p class="font-semibold text-maroon-800 dark:text-maroon-200">{{ t('state.error') }}</p>
    <button type="button" @click="$emit('retry')"
      class="mt-4 cursor-pointer rounded-full bg-maroon-700 px-5 py-2 text-sm font-semibold text-white hover:bg-maroon-800">
      {{ t('state.retry') }}
    </button>
  </div>

  <div v-else-if="loading" class="grid grid-cols-2 gap-4 lg:grid-cols-4" role="status" :aria-label="t('state.loading')">
    <div v-for="n in skeletons" :key="n" class="animate-pulse">
      <div class="aspect-4/3 rounded-2xl bg-stone-200 dark:bg-ink-soft"></div>
      <div class="mt-3 h-4 w-3/4 rounded bg-stone-200 dark:bg-ink-soft"></div>
    </div>
  </div>
</template>
