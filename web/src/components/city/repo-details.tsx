import { ExternalLink, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { getLanguageColor, NO_LANGUAGE } from '@/lib/languages'
import { formatLastPush, formatNumber, formatSize } from '@/lib/utils'
import type { HeightMetric, Repo } from '@/models/city.type'

interface RepoDetailsProps {
  repo: Repo
  heightMetric: HeightMetric
  onClose: () => void
}

export function RepoDetails({ repo, heightMetric, onClose }: RepoDetailsProps) {
  const stats = [
    heightMetric === 'commits'
      ? { label: 'Commits', value: formatNumber(repo.heightValue) }
      : { label: 'Tamanho', value: formatSize(repo.heightValue) },
    { label: 'Estrelas', value: formatNumber(repo.stars) },
    { label: 'Último push', value: formatLastPush(repo.pushedAt) },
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
          aria-label="Fechar detalhes"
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
        {repo.language ?? NO_LANGUAGE}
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
          Abrir no GitHub
          <ExternalLink />
        </a>
      </Button>
    </div>
  )
}
