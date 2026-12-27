import { ChevronDown, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { changeLanguage, LANGUAGES } from '@/i18n'

export function LanguageSelect() {
  const { t, i18n } = useTranslation()
  const current = LANGUAGES.find(({ code }) => code === i18n.language)

  return (
    <div className="bg-card focus-within:ring-ring relative flex h-10 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-sm font-medium focus-within:ring-2">
      <Globe className="size-4 max-sm:hidden" aria-hidden />
      <span aria-hidden>{current?.short}</span>
      <ChevronDown className="text-muted-foreground size-3.5" aria-hidden />
      {/* O select fica invisível por cima: mostra a sigla, mas abre com o nome inteiro */}
      <select
        aria-label={t('common.language')}
        value={i18n.language}
        onChange={(event) => changeLanguage(event.target.value)}
        className="bg-card absolute inset-0 cursor-pointer opacity-0"
      >
        {LANGUAGES.map(({ code, name }) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  )
}
