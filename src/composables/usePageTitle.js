import { watchEffect, toValue } from 'vue'
import { site } from '@/config/site'

/** usePageTitle(() => product.name) -> "Product name — Tibet Studios" */
export function usePageTitle(title) {
  watchEffect(() => {
    const text = toValue(title)
    document.title = text ? `${text} — ${site.name}` : site.name
  })
}
