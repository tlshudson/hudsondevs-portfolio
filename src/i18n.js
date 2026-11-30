import { computed, ref, watch } from 'vue'

import * as en from '@/data/content/en'
import * as pt from '@/data/content/pt'

export const LOCALES = ['pt', 'en']

const STORAGE_KEY = 'portfolio-locale'
const contents = { pt, en }

// Priority: ?lang= in the URL (shareable link), saved choice, then browser language.
function detectLocale() {
  try {
    const fromQuery = new URLSearchParams(window.location.search).get('lang')
    if (LOCALES.includes(fromQuery)) return fromQuery
  } catch {
    // window is unavailable outside the browser.
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (LOCALES.includes(saved)) return saved
  } catch {
    // Storage can be blocked (private mode, disabled site data).
  }
  const browser = (globalThis.navigator?.language || 'pt').toLowerCase()
  return browser.startsWith('pt') ? 'pt' : 'en'
}

export const locale = ref(detectLocale())

export function setLocale(value) {
  if (!LOCALES.includes(value)) return
  locale.value = value
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // The choice still applies for the current visit.
  }
  // A shared ?lang= link must not override the visitor's new choice on reload.
  const url = new URL(window.location.href)
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', value)
    window.history.replaceState(null, '', url)
  }
}

const content = computed(() => contents[locale.value])

export function useContent() {
  return content
}

// Keeps <html lang>, the tab title and the meta description in sync with the locale.
export function syncDocumentLocale() {
  watch(
    content,
    (current) => {
      document.documentElement.lang = current.meta.htmlLang
      document.title = current.meta.title
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', current.meta.description)
    },
    { immediate: true },
  )
}
