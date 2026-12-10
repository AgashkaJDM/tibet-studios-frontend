<script setup>
import { ref, onMounted } from 'vue'
import { Moon, Sun } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const isDark = ref(false)

function toggleDarkMode() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)

  try { localStorage.setItem('theme', isDark.value ? 'dark' : 'light') } catch { /* ignore */ }
}

onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark')
})
</script>

<template>
  <button type="button" @click="toggleDarkMode" :aria-label="t('theme')" :aria-pressed="isDark"
    class="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-stone-600 transition-colors hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-white/10">
    <Moon v-if="isDark" class="size-5" aria-hidden="true" />
    <Sun v-else class="size-5" aria-hidden="true" />
  </button>
</template>
