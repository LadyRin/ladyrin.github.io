import './assets/styles/main.scss'

import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import en from './locales/en.json'
import fr from './locales/fr.json'

const i18n = createI18n({
  legacy: false,
  locale: 'fr',
  fallbackLocale: 'en',
  // Some messages contain <strong>/<em> on purpose (rendered with v-html). They are
  // written by us in src/locales, never by users, so the XSS warning doesn't apply.
  warnHtmlMessage: false,
  messages: {
    en,
    fr
  }
})

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')
