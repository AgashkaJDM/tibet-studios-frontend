import { i18n } from '@/i18n'

const BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')

/** GET /api/<path>?lang=<current language>&...params */
async function get(path, params = {}) {
  const query = new URLSearchParams({ lang: i18n.global.locale.value })

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') query.set(key, value)
  }

  const response = await fetch(`${BASE}${path}?${query}`, { headers: { Accept: 'application/json' } })

  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`)
    error.status = response.status
    throw error
  }

  return response.json()
}

export const api = {
  categories: () => get('/categories'),
  category: (slug) => get(`/categories/${encodeURIComponent(slug)}`),
  products: (params) => get('/products', params),
  product: (slug) => get(`/products/${encodeURIComponent(slug)}`),
  banners: () => get('/banners'),
}

/** Counts one view of a product page (once per browser tab session). Never throws. */
export function trackProductView(slug) {
  try {
    const key = `viewed:${slug}`
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
  } catch { /* storage can be blocked: count anyway */ }

  fetch(`${BASE}/products/${encodeURIComponent(slug)}/view`, { method: 'POST', keepalive: true }).catch(() => {})
}
