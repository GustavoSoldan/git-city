import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { HomeCity } from '@/components/home-city'
import { LanguageSelect } from '@/components/language-select'
import { SearchForm } from '@/components/search-form'

const EXAMPLES = ['gaearon', 'torvalds', 'vercel']

export function Home() {
  const { t } = useTranslation()

  const readingTips = [
    { term: t('home.height'), meaning: t('home.heightMeaning') },
    { term: t('home.color'), meaning: t('home.colorMeaning') },
    { term: t('home.windows'), meaning: t('home.windowsMeaning') },
  ]

  return (
    <>
      <HomeCity />

      <header className="relative z-10 flex items-center justify-between p-4 lg:px-10 lg:py-6">
        <span className="text-xl font-bold">Git City</span>
        <LanguageSelect />
      </header>

      <section className="relative z-10 flex flex-1 flex-col px-5 pt-6 pb-6 lg:justify-center lg:px-10 lg:pt-0 lg:pb-20">
        <div className="flex max-w-xl flex-col gap-5 lg:gap-7">
          <h1 className="text-5xl leading-none font-bold tracking-tight text-balance sm:text-6xl xl:text-7xl">
            {t('home.title')}
          </h1>
          <p className="max-w-md text-lg text-pretty lg:text-xl">
            {t('home.description')}
          </p>

          <SearchForm size="large" className="max-w-lg" />

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground max-sm:w-full">
              {t('home.examples')}
            </span>
            {EXAMPLES.map((username) => (
              <Link
                key={username}
                to={`/${username}`}
                className="bg-card hover:bg-secondary focus-visible:ring-ring flex items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-sm font-medium transition-colors outline-none focus-visible:ring-2"
              >
                <img
                  src={`https://github.com/${username}.png?size=48`}
                  alt=""
                  className="bg-secondary size-6 rounded-full"
                />
                {username}
              </Link>
            ))}
          </div>
        </div>

        <dl
          aria-label={t('home.howToRead')}
          className="mt-auto flex flex-wrap gap-x-8 gap-y-1 pt-8 text-sm lg:mt-12 lg:pt-0"
        >
          {readingTips.map(({ term, meaning }) => (
            <div key={term} className="flex gap-1.5 lg:flex-col lg:gap-0.5">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-muted-foreground max-lg:text-foreground">
                {meaning}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
