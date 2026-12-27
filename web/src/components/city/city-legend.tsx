import { useTranslation } from 'react-i18next'

import { getLanguageColor } from '@/lib/languages'
import type { HeightMetric, Repo } from '@/models/city.type'

const MAX_LANGUAGES = 6

interface CityLegendProps {
  repos: Repo[]
  heightMetric: HeightMetric
}

export function CityLegend({ repos, heightMetric }: CityLegendProps) {
  const { t } = useTranslation()
  const counts = new Map<string | null, number>()
  for (const { language } of repos) {
    counts.set(language, (counts.get(language) ?? 0) + 1)
  }
  const languages = [...counts]
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_LANGUAGES)

  return (
    <div className="flex flex-col gap-2 text-sm">
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {languages.map(([language, count]) => (
          <li key={language} className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-xs"
              style={{ backgroundColor: getLanguageColor(language) }}
            />
            {language ?? t('common.noLanguage')}{' '}
            <span className="text-muted-foreground">{count}</span>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground">
        {heightMetric === 'commits'
          ? t('city.legendCommits')
          : t('city.legendSize')}
      </p>
    </div>
  )
}
