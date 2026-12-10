// Visitor statistics. Works only in the production build and only for the ids you set in .env:
//   VITE_GA_ID=G-XXXXXXXXXX     Google Analytics 4
//   VITE_YM_ID=12345678         Yandex Metrica
const GA = import.meta.env.VITE_GA_ID
const YM = import.meta.env.VITE_YM_ID

function addScript(src) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

export function setupAnalytics(router) {
  if (!import.meta.env.PROD || (!GA && !YM)) return

  if (GA) {
    window.dataLayer = window.dataLayer || []
    window.gtag = function () { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', GA, { send_page_view: false })
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA)}`)
  }

  if (YM) {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments) }
    window.ym.l = Date.now()
    window.ym(Number(YM), 'init', { defer: true, clickmap: true, trackLinks: true, accurateTrackBounce: true })
    addScript('https://mc.yandex.ru/metrika/tag.js')
  }

  // single-page site: report every page change
  router.afterEach((to) => {
    if (GA) window.gtag('event', 'page_view', { page_path: to.fullPath, page_title: document.title })
    if (YM) window.ym(Number(YM), 'hit', to.fullPath)
  })
}
