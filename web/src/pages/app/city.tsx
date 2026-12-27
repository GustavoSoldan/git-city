import { Loader2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { CityView } from '@/components/city/city-view'
import { SearchForm } from '@/components/search-form'
import { useCity } from '@/hooks/queries/use-city'

export function CityPage() {
  const { username = '' } = useParams()
  const { data: city, error, isPending } = useCity(username)

  return (
    <>
      {city && city.repos.length > 0 && (
        <CityView key={city.username} city={city} />
      )}

      <header className="pointer-events-none relative z-10 flex items-center justify-between gap-4 p-3 sm:p-4 [&>*]:pointer-events-auto">
        <Link
          to="/"
          className="bg-card shrink-0 rounded-md border px-3 py-1.5 text-lg font-bold"
        >
          Git City
        </Link>
        <SearchForm className="w-full max-w-xs" />
      </header>

      {isPending && (
        <p
          role="status"
          className="flex flex-1 items-center justify-center gap-2"
        >
          <Loader2 className="animate-spin" />
          Construindo a cidade de {username}
        </p>
      )}

      {error && (
        <CityMessage
          title="Não deu para construir essa cidade"
          description={
            error.response?.data.message ??
            'Não foi possível falar com o servidor. Tente de novo em instantes.'
          }
        />
      )}

      {city?.repos.length === 0 && (
        <CityMessage
          title="Terreno vazio"
          description={`${city.username} ainda não tem repositórios públicos próprios.`}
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
