import { getLanguageColor, NO_LANGUAGE } from '@/lib/languages'
import type { HeightMetric, Repo } from '@/models/city.type'

const MAX_LANGUAGES = 6

interface CityLegendProps {
  repos: Repo[]
  heightMetric: HeightMetric
}

export function CityLegend({ repos, heightMetric }: CityLegendProps) {
  const counts = new Map<string, number>()
  for (const { language } of repos) {
    const name = language ?? NO_LANGUAGE
    counts.set(name, (counts.get(name) ?? 0) + 1)
  }
  const languages = [...counts]
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_LANGUAGES)

  return (
    <div className="flex flex-col gap-2 text-sm">
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {languages.map(([name, count]) => (
          <li key={name} className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-xs"
              style={{ backgroundColor: getLanguageColor(name) }}
            />
            {name} <span className="text-muted-foreground">{count}</span>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground">
        Altura:{' '}
        {heightMetric === 'commits' ? 'commits' : 'tamanho do repositório'}.
        Janelas acesas: atividade recente.
      </p>
    </div>
  )
}
