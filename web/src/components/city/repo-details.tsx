import { ExternalLink, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { getLanguageColor } from '@/lib/languages'
import { formatNumber, formatSize, formatTimeAgo } from '@/lib/utils'
import type { HeightMetric, Repo } from '@/models/city.type'

interface RepoDetailsProps {
  repo: Repo
  heightMetric: HeightMetric
  onClose: () => void
}

export function RepoDetails({ repo, heightMetric, onClose }: RepoDetailsProps) {
  const { t, i18n } = useTranslation()
  const locale = i18n.language

  const stats = [
    heightMetric === 'commits'
      ? {
          label: t('repo.commits'),
          value: formatNumber(repo.heightValue, locale),
        }
      : {
          label: t('repo.size'),
          value: formatSize(repo.heightValue, locale),
        },
    { label: t('repo.stars'), value: formatNumber(repo.stars, locale) },
    {
      label: t('repo.lastPush'),
      value: repo.pushedAt
        ? formatTimeAgo(repo.pushedAt, locale)
        : t('repo.neverPushed'),
    },
  ]

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h2 className="min-w-0 text-xl font-semibold break-words">
          {repo.name}
        </h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label={t('repo.close')}
          className="-mt-1 -mr-1"
        >
          <X />
        </Button>
      </div>

      {repo.description && (
        <p className="text-muted-foreground line-clamp-3 text-sm">
          {repo.description}
        </p>
      )}

      <p className="flex items-center gap-1.5 text-sm">
        <span
          className="size-2.5 rounded-xs"
          style={{ backgroundColor: getLanguageColor(repo.language) }}
        />
        {repo.language ?? t('common.noLanguage')}
      </p>

      <dl className="flex flex-wrap gap-x-6 gap-y-2">
        {stats.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-muted-foreground text-sm">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <Button asChild variant="secondary">
        <a href={repo.url} target="_blank" rel="noreferrer">
          {t('repo.open')}
          <ExternalLink />
        </a>
      </Button>
    </div>
  )
}
