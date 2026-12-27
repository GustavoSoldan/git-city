import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'

export function ErrorPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="text-2xl font-semibold">Essa rua não existe</h1>
      <p className="text-muted-foreground">
        A página não foi encontrada ou algo quebrou no caminho.
      </p>
      <Button asChild>
        <Link to="/">Voltar ao início</Link>
      </Button>
    </main>
  )
}
