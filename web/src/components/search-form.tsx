import { ArrowRight } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface SearchFormProps {
  /** `large` para a tela inicial, `compact` para o topo da cidade. */
  size: 'large' | 'compact'
  className?: string
}

export function SearchForm({ size, className }: SearchFormProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const isLarge = size === 'large'

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const value = username.trim().replace(/^@/, '')
    if (!value) return
    navigate(`/${encodeURIComponent(value)}`)
    setUsername('')
  }

  return (
    <form onSubmit={handleSubmit} className={cn('flex gap-2', className)}>
      <Input
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        aria-label={t('common.username')}
        placeholder={t('common.username')}
        autoCapitalize="none"
        autoComplete="off"
        spellCheck={false}
        className={cn(
          'bg-card dark:bg-card h-10',
          isLarge && 'h-13 px-4 text-base md:text-base',
        )}
      />
      <Button
        type="submit"
        size="lg"
        aria-label={t('common.seeCity')}
        className={cn(isLarge ? 'h-13 text-base' : 'max-sm:px-3')}
      >
        <span className={cn(!isLarge && 'max-sm:hidden')}>
          {t('common.seeCity')}
        </span>
        <ArrowRight className={cn(!isLarge && 'sm:hidden')} />
      </Button>
    </form>
  )
}
