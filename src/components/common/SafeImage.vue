<script setup>
// <img> that shows a neutral placeholder if the file is missing or broken.
import { ref, watch } from 'vue'
import { ImageOff } from '@lucide/vue'

const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  eager: { type: Boolean, default: false },
})

const failed = ref(!props.src)
watch(() => props.src, (value) => { failed.value = !value })
</script>

<template>
  <img v-if="!failed" :src="src" :alt="alt" :loading="eager ? 'eager' : 'lazy'" decoding="async"
    @error="failed = true" />
  <div v-else role="img" :aria-label="alt"
    class="flex items-center justify-center bg-stone-200 text-stone-400 dark:bg-ink-soft dark:text-stone-600">
    <ImageOff class="size-8" aria-hidden="true" />
  </div>
</template>
