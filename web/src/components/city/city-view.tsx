import { Loader2 } from 'lucide-react'
import { lazy, Suspense, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { buildCity } from '@/lib/city-layout'
import type { City } from '@/models/city.type'

import { CityLegend } from './city-legend'
import { RepoDetails } from './repo-details'

// O Three.js é pesado, então só carrega quando existe uma cidade para mostrar
const CityScene = lazy(() => import('./city-scene'))

interface CityViewProps {
  city: City
}

export function CityView({ city }: CityViewProps) {
  const { t } = useTranslation()
  const [selectedName, setSelectedName] = useState<string | null>(null)
  const buildings = useMemo(() => buildCity(city.repos), [city.repos])
  const selectedRepo = city.repos.find((repo) => repo.name === selectedName)

  return (
    <>
      <div className="absolute inset-0">
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center">
              <Loader2
                className="animate-spin"
                aria-label={t('common.loading')}
              />
            </div>
          }
        >
          <CityScene
            buildings={buildings}
            selectedName={selectedName}
            onSelect={setSelectedName}
          />
        </Suspense>
      </div>

      <aside className="bg-card absolute inset-x-3 bottom-3 flex flex-col gap-3 rounded-md border p-4 sm:right-auto sm:bottom-4 sm:left-4 sm:w-80">
        <div className="flex items-center gap-3">
          <img
            src={city.avatarUrl}
            alt=""
            className="size-10 rounded-md object-cover"
          />
          <div className="min-w-0">
            <h1 className="truncate font-semibold">
              {city.name ?? city.username}
            </h1>
            <p className="text-muted-foreground truncate text-sm">
              @{city.username},{' '}
              {t('city.buildings', { count: city.repos.length })}
            </p>
          </div>
        </div>

        <select
          aria-label={t('city.chooseRepo')}
          value={selectedName ?? ''}
          onChange={(event) => setSelectedName(event.target.value || null)}
          className="bg-secondary border-input focus-visible:ring-ring h-9 w-full rounded-md border px-2 text-sm outline-none focus-visible:ring-2"
        >
          <option value="">{t('city.chooseRepo')}</option>
          {buildings.map(({ repo }) => (
            <option key={repo.name} value={repo.name}>
              {repo.name}
            </option>
          ))}
        </select>

        {selectedRepo ? (
          <RepoDetails
            repo={selectedRepo}
            heightMetric={city.heightMetric}
            onClose={() => setSelectedName(null)}
          />
        ) : (
          <CityLegend repos={city.repos} heightMetric={city.heightMetric} />
        )}
      </aside>
    </>
  )
}
