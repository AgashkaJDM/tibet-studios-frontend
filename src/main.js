import { createApp } from 'vue'
import '@fontsource-variable/inter'
import '@fontsource-variable/montserrat'
import App from './App.vue'
import router from './router'
import { i18n } from './i18n'
import { setupAnalytics } from './analytics'
import './style.css'

setupAnalytics(router)

createApp(App).use(router).use(i18n).mount('#app')
