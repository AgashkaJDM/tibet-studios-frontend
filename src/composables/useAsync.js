import { ref, watch, onScopeDispose } from 'vue'
import { i18n } from '@/i18n'

/**
 * Loads data and reloads it when the language or any of the "sources" change.
 *   const { data, loading, error, reload } = useAsync(() => api.categories())
 *   const { data } = useAsync(() => api.category(route.params.slug), () => route.params.slug)
 */
export function useAsync(load, source = () => null) {
  const data = ref(null)
  const loading = ref(true)
  const error = ref(null)
  let run = 0

  async function reload() {
    const current = ++run // an older, slower answer must not replace a newer one
    loading.value = true
    error.value = null

    try {
      const result = await load()
      if (current === run) data.value = result
    } catch (e) {
      if (current === run) error.value = e
    } finally {
      if (current === run) loading.value = false
    }
  }

  const stop = watch([() => i18n.global.locale.value, source], reload, { immediate: true })
  onScopeDispose(() => { run++; stop() })

  return { data, loading, error, reload }
}
