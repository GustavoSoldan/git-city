import type { Repo } from '@/models/city.type'

import { createRandom } from './random'

const BUILDING_COUNT = 33
const LANGUAGES = [
  'TypeScript',
  'TypeScript',
  'JavaScript',
  'Python',
  'Go',
  'Rust',
  'Vue',
  'Ruby',
  'Kotlin',
  'CSS',
]
/** Dias desde o último push. Poucos dias acendem mais janelas. */
const ACTIVITY = [2, 5, 12, 20, 60, 120, 300]

/** Repositórios inventados para a tela inicial, sem gastar consultas ao GitHub. */
export function createShowcaseRepos(): Repo[] {
  const random = createRandom('vitrine')
  const pick = <T>(options: T[]) =>
    options[Math.floor(random() * options.length)]

  return Array.from({ length: BUILDING_COUNT }, (_, index) => ({
    name: `showcase-${index}`,
    description: null,
    url: '',
    language: pick(LANGUAGES),
    stars: Math.floor(random() * 3000),
    heightValue: Math.round(4000 / (index + 1) ** 1.3 + random() * 60),
    pushedAt: new Date(Date.now() - pick(ACTIVITY) * 86_400_000).toISOString(),
  }))
}
