import { Link } from 'react-router-dom'

import { SearchForm } from '@/components/search-form'

const EXAMPLES = ['gaearon', 'torvalds', 'vercel']

export function Home() {
  return (
    <section className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-6 px-5 py-12">
      <h1 className="text-5xl leading-none font-bold tracking-tight text-balance sm:text-6xl">
        Todo GitHub é uma cidade
      </h1>
      <p className="text-muted-foreground max-w-md text-lg">
        Cada repositório vira um prédio. Os ativos ficam com as luzes acesas, os
        esquecidos apagam.
      </p>
      <SearchForm />
      <p className="text-muted-foreground">
        Visite:{' '}
        {EXAMPLES.map((username, index) => (
          <span key={username}>
            {index > 0 && ', '}
            <Link
              to={`/${username}`}
              className="text-primary underline-offset-4 hover:underline"
            >
              {username}
            </Link>
          </span>
        ))}
      </p>
    </section>
  )
}
