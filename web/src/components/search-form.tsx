import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface SearchFormProps {
  className?: string
}

export function SearchForm({ className }: SearchFormProps) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')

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
        aria-label="Usuário do GitHub"
        placeholder="Usuário do GitHub"
        autoCapitalize="none"
        autoComplete="off"
        spellCheck={false}
        className="bg-card dark:bg-card h-10"
      />
      <Button type="submit" size="lg">
        Ver cidade
      </Button>
    </form>
  )
}
