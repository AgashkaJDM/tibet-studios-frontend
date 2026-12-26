<script setup>
import { useI18n } from 'vue-i18n'
import { Phone, Mail, MapPin, Clock, Send, AtSign } from '@lucide/vue'
import TikTokIcon from '@/components/common/TikTokIcon.vue'
import { site } from '@/config/site'
import { usePageTitle } from '@/composables/usePageTitle'

const { t } = useI18n()
usePageTitle(() => t('contacts.title'))

const tel = `tel:${site.phone.replace(/[^+\d]/g, '')}`
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <h1 class="text-3xl font-semibold text-maroon-900 sm:text-4xl dark:text-white">{{ t('contacts.title') }}</h1>
    <p class="mt-3 max-w-2xl text-lg text-stone-600 dark:text-stone-300">{{ t('contacts.text') }}</p>

    <div class="mt-10 grid gap-5 sm:grid-cols-2">
      <a :href="tel" class="glass group rounded-3xl p-7 transition hover:-translate-y-1">
        <Phone class="size-7 text-maroon-700 dark:text-saffron-400" aria-hidden="true" />
        <div class="mt-4 text-sm font-bold tracking-widest text-stone-500 uppercase">{{ t('contacts.phone') }}</div>
        <div class="mt-1 text-xl font-semibold text-stone-900 dark:text-white">{{ site.phone }}</div>
      </a>

      <a :href="`mailto:${site.email}`" class="glass group rounded-3xl p-7 transition hover:-translate-y-1">
        <Mail class="size-7 text-maroon-700 dark:text-saffron-400" aria-hidden="true" />
        <div class="mt-4 text-sm font-bold tracking-widest text-stone-500 uppercase">{{ t('contacts.email') }}</div>
        <div class="mt-1 text-xl font-semibold break-all text-stone-900 dark:text-white">{{ site.email }}</div>
      </a>

      <div class="glass rounded-3xl p-7">
        <MapPin class="size-7 text-maroon-700 dark:text-saffron-400" aria-hidden="true" />
        <div class="mt-4 text-sm font-bold tracking-widest text-stone-500 uppercase">{{ t('contacts.address') }}</div>
        <div class="mt-1 text-xl font-semibold text-stone-900 dark:text-white">{{ t('contacts.addressValue') }}</div>
      </div>

      <div class="glass rounded-3xl p-7">
        <Clock class="size-7 text-maroon-700 dark:text-saffron-400" aria-hidden="true" />
        <div class="mt-4 text-sm font-bold tracking-widest text-stone-500 uppercase">{{ t('contacts.hours') }}</div>
        <div class="mt-1 text-xl font-semibold text-stone-900 dark:text-white">{{ t('contacts.hoursValue') }}</div>
      </div>
    </div>

    <div v-if="site.instagram || site.telegram || site.tiktok" class="mt-8 flex flex-wrap items-center gap-3">
      <span class="text-sm font-bold tracking-widest text-stone-500 uppercase">{{ t('contacts.social') }}</span>
      <a v-if="site.instagram" :href="site.instagram" target="_blank" rel="noopener"
        class="inline-flex items-center gap-2 rounded-full bg-maroon-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-800">
        <AtSign class="size-4" aria-hidden="true" /> Instagram
      </a>
      <a v-if="site.telegram" :href="site.telegram" target="_blank" rel="noopener"
        class="inline-flex items-center gap-2 rounded-full bg-maroon-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-800">
        <Send class="size-4" aria-hidden="true" /> Telegram
      </a>
      <a v-if="site.tiktok" :href="site.tiktok" target="_blank" rel="noopener"
        class="inline-flex items-center gap-2 rounded-full bg-maroon-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-800">
        <TikTokIcon class="size-4" /> TikTok
      </a>
    </div>

    <p class="mt-10 rounded-2xl glass p-5 text-stone-700 dark:text-saffron-100">
      {{ t('contacts.note') }}
    </p>
  </div>
</template>
