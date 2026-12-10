<script setup>
// Three "frosted glass" cards (iOS style), placed under the banner.
import { useI18n } from 'vue-i18n'
import { PenTool, Armchair, Gift } from '@lucide/vue'

const { t } = useI18n()

const features = [
  { key: 'f1', icon: PenTool },
  { key: 'f2', icon: Armchair },
  { key: 'f3', icon: Gift },
]
</script>

<template>
  <section class="relative z-10 mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8">
    <!-- soft colored light behind the glass -->
    <div class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full overflow-hidden" aria-hidden="true">
      <div class="absolute top-10 left-[8%] size-56 rounded-full bg-saffron-300/50 blur-3xl dark:bg-saffron-500/20"></div>
      <div class="absolute top-16 right-[10%] size-64 rounded-full bg-maroon-300/40 blur-3xl dark:bg-maroon-500/25"></div>
    </div>

    <ul class="grid gap-3 sm:gap-4 md:grid-cols-3">
      <li v-for="item in features" :key="item.key"
        class="group relative flex items-center gap-4 overflow-hidden rounded-[28px] border border-white/70 bg-white/40 p-4 shadow-[0_10px_40px_-10px_rgba(80,20,25,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 transition-transform duration-300 hover:-translate-y-1 sm:p-5 dark:border-white/15 dark:bg-white/10 dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.18)]">
        <!-- glossy highlight -->
        <span class="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/50 to-transparent dark:from-white/10" aria-hidden="true"></span>
        <span class="relative flex size-14 shrink-0 items-center justify-center rounded-[20px] bg-linear-to-br from-saffron-300 to-saffron-500 text-maroon-950 shadow-[0_6px_16px_-4px_rgba(217,126,6,0.7),inset_0_1px_0_rgba(255,255,255,0.7)]">
          <component :is="item.icon" class="size-7" stroke-width="2" aria-hidden="true" />
        </span>
        <p class="relative text-[15px] leading-snug font-semibold text-maroon-950 sm:text-base dark:text-white">
          {{ t(`features.${item.key}`) }}
        </p>
      </li>
    </ul>
  </section>
</template>
