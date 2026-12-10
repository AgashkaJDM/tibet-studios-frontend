<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Menu, X, Phone } from '@lucide/vue'
import { site } from '@/config/site'
import ToggleDarkMode from '../common/ToggleDarkMode.vue'
import LanguageSwitcher from '../common/LanguageSwitcher.vue'

const { t } = useI18n()
const route = useRoute()
const open = ref(false)

watch(() => route.fullPath, () => { open.value = false })

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/catalog', key: 'nav.catalog' },
  { to: '/about', key: 'nav.about' },
  { to: '/contacts', key: 'nav.contacts' },
]

function isActive(to) {
  return to === '/' ? route.path === '/' : route.path.startsWith(to)
}
</script>

<template>
  <header class="sticky top-0 z-40 glass-bar">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
      <RouterLink to="/" class="flex items-center gap-2.5" :aria-label="site.name">
        <img :src="site.logo" :alt="site.name" class="h-9 w-auto" />
        <span v-if="site.showNameNextToLogo" class="font-display text-sm font-semibold tracking-tight text-maroon-800 dark:text-white sm:text-base">
          {{ site.name }}
        </span>
      </RouterLink>

      <nav class="hidden items-center gap-1 md:flex" :aria-label="t('nav.menu')">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to"
          class="rounded-full px-4 py-2 text-sm font-semibold transition-colors"
          :class="isActive(link.to)
            ? 'bg-maroon-700 text-white'
            : 'text-stone-700 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-white/10'">
          {{ t(link.key) }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-1.5 sm:gap-2">
        <a :href="`tel:${site.phone.replace(/[^+\d]/g, '')}`"
          class="hidden items-center gap-2 text-sm font-semibold text-stone-700 hover:text-maroon-700 dark:text-stone-300 dark:hover:text-saffron-400 lg:flex">
          <Phone class="size-4" aria-hidden="true" /> {{ site.phone }}
        </a>
        <LanguageSwitcher />
        <ToggleDarkMode />
        <button type="button" class="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-stone-700 hover:bg-stone-200/70 dark:text-stone-200 dark:hover:bg-white/10 md:hidden"
          :aria-label="t('nav.menu')" :aria-expanded="open" @click="open = !open">
          <X v-if="open" class="size-5" aria-hidden="true" />
          <Menu v-else class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav v-if="open" class="border-t border-stone-200 px-4 py-3 dark:border-white/10 md:hidden" :aria-label="t('nav.menu')">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to"
        class="block rounded-xl px-4 py-3 font-semibold"
        :class="isActive(link.to) ? 'bg-maroon-700 text-white' : 'text-stone-700 dark:text-stone-200'">
        {{ t(link.key) }}
      </RouterLink>
    </nav>
  </header>
</template>
