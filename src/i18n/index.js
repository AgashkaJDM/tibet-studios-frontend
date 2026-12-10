import { createI18n } from 'vue-i18n'
import tk from './tk'
import ru from './ru'
import en from './en'

export const LOCALES = [
  { code: 'tk', label: 'TK', name: 'Türkmençe' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'en', label: 'EN', name: 'English' },
]

const DEFAULT = 'tk'

function startLocale() {
  try {
    const saved = localStorage.getItem('locale')
    if (LOCALES.some((l) => l.code === saved)) return saved
  } catch { /* storage can be blocked */ }
  return DEFAULT
}

export const i18n = createI18n({
  legacy: false,
  locale: startLocale(),
  fallbackLocale: DEFAULT,
  messages: { tk, ru, en },
})

export function setLocale(code) {
  if (!LOCALES.some((l) => l.code === code)) return
  i18n.global.locale.value = code
  document.documentElement.lang = code
  try { localStorage.setItem('locale', code) } catch { /* ignore */ }
}

document.documentElement.lang = i18n.global.locale.value
