<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Phone, Mail, MapPin, Send, AtSign } from '@lucide/vue'
import TikTokIcon from '@/components/common/TikTokIcon.vue'
import { site } from '@/config/site'
import { api } from '@/api'
import { useAsync } from '@/composables/useAsync'

const { t } = useI18n()
const { data } = useAsync(() => api.categories())
const year = new Date().getFullYear()
</script>

<template>
  <footer class="glass-dark mt-24 text-maroon-100">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
      <div>
        <div class="flex items-center gap-2.5">
          <img :src="site.logo" :alt="site.name" class="h-10 w-auto" />
          <span v-if="site.showNameNextToLogo" class="font-display text-lg font-semibold text-white">{{ site.name }}</span>
        </div>
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-maroon-200/80">{{ t('hero.text') }}</p>
      </div>

      <div>
        <h2 class="font-sans text-xs font-bold tracking-widest text-saffron-400 uppercase">{{ t('footer.sections') }}</h2>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="category in data?.data" :key="category.id">
            <RouterLink :to="`/category/${category.slug}`" class="hover:text-saffron-300">{{ category.name }}</RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="font-sans text-xs font-bold tracking-widest text-saffron-400 uppercase">{{ t('footer.contacts') }}</h2>
        <ul class="mt-4 space-y-3 text-sm">
          <li><a :href="`tel:${site.phone.replace(/[^+\d]/g, '')}`" class="flex items-center gap-2.5 hover:text-saffron-300"><Phone class="size-4 shrink-0" aria-hidden="true" />{{ site.phone }}</a></li>
          <li><a :href="`mailto:${site.email}`" class="flex items-center gap-2.5 hover:text-saffron-300"><Mail class="size-4 shrink-0" aria-hidden="true" />{{ site.email }}</a></li>
          <li class="flex items-start gap-2.5"><MapPin class="mt-0.5 size-4 shrink-0" aria-hidden="true" />{{ t('contacts.addressValue') }}</li>
          <li v-if="site.instagram"><a :href="site.instagram" target="_blank" rel="noopener" class="flex items-center gap-2.5 hover:text-saffron-300"><AtSign class="size-4" aria-hidden="true" />Instagram</a></li>
          <li v-if="site.telegram"><a :href="site.telegram" target="_blank" rel="noopener" class="flex items-center gap-2.5 hover:text-saffron-300"><Send class="size-4" aria-hidden="true" />Telegram</a></li>
          <li v-if="site.tiktok"><a :href="site.tiktok" target="_blank" rel="noopener" class="flex items-center gap-2.5 hover:text-saffron-300"><TikTokIcon class="size-4" />TikTok</a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/10 py-5 text-center text-xs text-maroon-200/70">
      © {{ year }} {{ site.name }}. {{ t('footer.rights') }}
    </div>
  </footer>
</template>
