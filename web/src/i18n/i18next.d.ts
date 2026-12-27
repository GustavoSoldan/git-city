import 'i18next'

import type { Translation } from './locales/pt-br'

// Faz o TypeScript avisar quando uma chave de tradução não existe
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: Translation }
  }
}
