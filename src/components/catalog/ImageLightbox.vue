<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { X, ChevronLeft, ChevronRight } from '@lucide/vue'

const props = defineProps({
  images: { type: Array, required: true },
  index: { type: Number, required: true },
  alt: { type: String, default: '' },
})
const emit = defineEmits(['close', 'change'])
const { t } = useI18n()

function go(step) {
  emit('change', (props.index + step + props.images.length) % props.images.length)
}

function onKey(event) {
  if (event.key === 'Escape') emit('close')
  if (event.key === 'ArrowLeft') go(-1)
  if (event.key === 'ArrowRight') go(1)
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  document.body.style.overflow = 'hidden'
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true"
    @click.self="emit('close')">
    <button type="button" :aria-label="t('catalog.close')" @click="emit('close')"
      class="absolute top-4 right-4 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
      <X class="size-6" aria-hidden="true" />
    </button>
    <template v-if="images.length > 1">
      <button type="button" :aria-label="t('catalog.prev')" @click="go(-1)"
        class="absolute left-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
        <ChevronLeft class="size-6" aria-hidden="true" />
      </button>
      <button type="button" :aria-label="t('catalog.next')" @click="go(1)"
        class="absolute right-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
        <ChevronRight class="size-6" aria-hidden="true" />
      </button>
    </template>
    <img :src="images[index].url" :alt="alt" class="max-h-full max-w-full rounded-lg object-contain" />
  </div>
</template>
