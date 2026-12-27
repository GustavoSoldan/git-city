import { Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'

import { CityView } from '@/components/city/city-view'
import { LanguageSelect } from '@/components/language-select'
import { SearchForm } from '@/components/search-form'
import { useCity } from '@/hooks/queries/use-city'

export function CityPage() {
  const { t } = useTranslation()
  const { username = '' } = useParams()
  const { data: city, error, isPending } = useCity(username)

  return (
    <>
      {city && city.repos.length > 0 && (
        <CityView key={city.username} city={city} />
      )}

      <header className="pointer-events-none relative z-10 flex items-center justify-between gap-2 p-3 sm:p-4 [&>*]:pointer-events-auto">
        <Link
          to="/"
          className="bg-card shrink-0 rounded-md border px-3 py-1.5 text-lg font-bold"
        >
          Git City
        </Link>
        <div className="flex min-w-0 gap-2">
          <SearchForm size="compact" className="min-w-0" />
          <LanguageSelect />
        </div>
      </header>

      {isPending && (
        <p
          role="status"
          className="flex flex-1 items-center justify-center gap-2"
        >
          <Loader2 className="animate-spin" />
          {t('city.building', { username })}
        </p>
      )}

      {error && (
        <CityMessage
          title={t('city.errorTitle')}
          description={t(`errors.${error.response?.data.code ?? 'network'}`)}
        />
      )}

      {city?.repos.length === 0 && (
        <CityMessage
          title={t('city.emptyTitle')}
          description={t('city.emptyDescription', { username: city.username })}
        />
      )}
    </>
  )
}

interface CityMessageProps {
  title: string
  description: string
}

function CityMessage({ title, description }: CityMessageProps) {
  return (
    <div
      role="alert"
      className="flex flex-1 flex-col items-center justify-center gap-2 px-5 text-center"
    >
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-muted-foreground max-w-md">{description}</p>
    </div>
  )
}
