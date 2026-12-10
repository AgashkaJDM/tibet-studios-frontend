<script setup>
// Big banner on the home page. Banners come from the admin panel (GET /api/banners).
// One banner = a plain picture, several banners = a slider that turns by itself.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ChevronLeft, ChevronRight } from '@lucide/vue'

const AUTOPLAY_MS = 5000

const props = defineProps({ banners: { type: Array, required: true } })
const { t } = useI18n()

const count = computed(() => props.banners.length)
const index = ref(0)
const paused = ref(false)
const reduced = ref(false)
let timer
let startX = null

const go = (i) => { index.value = (i + count.value) % count.value }

function start() {
  stop()
  if (reduced.value || count.value < 2) return
  timer = setInterval(() => { if (!paused.value) go(index.value + 1) }, AUTOPLAY_MS)
}
function stop() { clearInterval(timer) }
function manual(i) { go(i); start() }

function onTouchStart(e) { startX = e.touches[0].clientX; paused.value = true }
function onTouchEnd(e) {
  if (startX !== null) {
    const dx = e.changedTouches[0].clientX - startX
    if (Math.abs(dx) > 40) manual(index.value + (dx < 0 ? 1 : -1))
  }
  startX = null
  paused.value = false
}

const trackStyle = computed(() => ({ transform: `translateX(-${index.value * 100}%)` }))
const isInternal = (link) => link.startsWith('/')

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  start()
})
onBeforeUnmount(stop)
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 pt-6 sm:px-6" role="region" aria-roledescription="carousel"
    @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <div class="relative overflow-hidden rounded-3xl bg-maroon-900 shadow-xl ring-1 ring-black/5 sm:rounded-4xl"
      @touchstart.passive="onTouchStart" @touchend="onTouchEnd">
      <div class="flex transition-transform duration-700 ease-out motion-reduce:transition-none" :style="trackStyle">
        <div v-for="(banner, i) in banners" :key="banner.id" class="w-full shrink-0" role="group"
          aria-roledescription="slide" :aria-label="`${i + 1} / ${count}`" :aria-hidden="i !== index">
          <component :is="banner.link ? (isInternal(banner.link) ? RouterLink : 'a') : 'div'"
            v-bind="banner.link ? (isInternal(banner.link) ? { to: banner.link } : { href: banner.link, target: '_blank', rel: 'noopener' }) : {}"
            :tabindex="banner.link && i !== index ? -1 : undefined" class="block">
            <img :src="banner.image_url" :alt="banner.alt || ''" :fetchpriority="i === 0 ? 'high' : 'auto'"
              :loading="i === 0 ? 'eager' : 'lazy'" class="aspect-16/9 w-full object-cover sm:aspect-16/7" />
          </component>
        </div>
      </div>

      <template v-if="count > 1">
        <button type="button" :aria-label="t('banner.prev')" @click="manual(index - 1)"
          class="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30 sm:flex">
          <ChevronLeft class="size-6" aria-hidden="true" />
        </button>
        <button type="button" :aria-label="t('banner.next')" @click="manual(index + 1)"
          class="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30 sm:flex">
          <ChevronRight class="size-6" aria-hidden="true" />
        </button>

        <div class="absolute top-3 left-1/2 flex -translate-x-1/2 gap-2 sm:top-4">
          <button v-for="(banner, i) in banners" :key="banner.id" type="button" :aria-label="`${i + 1} / ${count}`"
            :aria-current="i === index" @click="manual(i)"
            class="h-2.5 cursor-pointer rounded-full transition-all"
            :class="i === index ? 'w-8 bg-saffron-400' : 'w-2.5 bg-white/60 hover:bg-white'"></button>
        </div>
      </template>
    </div>
  </section>
</template>
