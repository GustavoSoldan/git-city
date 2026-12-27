import { lazy, Suspense, useState } from 'react'

import { buildCity } from '@/lib/city-layout'
import { createShowcaseRepos } from '@/lib/showcase-city'

const CityScene = lazy(() => import('./city/city-scene'))

/** A cidade ao vivo atrás do texto da tela inicial. É só decoração. */
export function HomeCity() {
  const [buildings] = useState(() => buildCity(createShowcaseRepos()))

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Suspense>
        <div className="h-full transition-opacity duration-1000 starting:opacity-0">
          <CityScene
            buildings={buildings}
            selectedName={null}
            onSelect={() => {}}
            isShowcase
          />
        </div>
      </Suspense>
      <div className="from-background via-background/75 absolute inset-0 bg-linear-to-b via-45% to-transparent to-70% lg:bg-linear-to-r lg:via-40%" />
      {/* Escurece o pé da tela, onde fica a legenda no celular */}
      <div className="from-background absolute inset-x-0 bottom-0 h-40 bg-linear-to-t to-transparent lg:hidden" />
    </div>
  )
}
