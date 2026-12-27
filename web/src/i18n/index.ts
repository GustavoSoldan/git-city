import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import { en } from './locales/en'
import { es } from './locales/es'
import { ptBR } from './locales/pt-br'

export const LANGUAGES = [
  { code: 'pt-BR', short: 'PT', name: 'Português' },
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'es', short: 'ES', name: 'Español' },
] as const

const STORAGE_KEY = 'language'

/** A escolha da pessoa vale mais; sem ela, usa o idioma do navegador. */
function detectLanguage(): string {
  const candidates = [localStorage.getItem(STORAGE_KEY), ...navigator.languages]
  for (const candidate of candidates) {
    const base = candidate?.toLowerCase().split('-')[0]
    const match = LANGUAGES.find(({ code }) => code.split('-')[0] === base)
    if (match) return match.code
  }
  return 'en'
}

// Mantém o <html lang> certo para leitores de tela e para o tradutor do navegador
i18next.on('languageChanged', (language) => {
  document.documentElement.lang = language
})

i18next.use(initReactI18next).init({
  resources: {
    'pt-BR': { translation: ptBR },
    en: { translation: en },
    es: { translation: es },
  },
  lng: detectLanguage(),
  fallbackLng: 'en',
  // O React já protege contra código malicioso nos textos
  interpolation: { escapeValue: false },
})

export function changeLanguage(language: string) {
  localStorage.setItem(STORAGE_KEY, language)
  i18next.changeLanguage(language)
}
