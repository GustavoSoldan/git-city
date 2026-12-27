/** O que a altura do prédio representa: commits ou tamanho em KB. */
export type HeightMetric = 'commits' | 'size'

export interface Repo {
  name: string
  description: string | null
  url: string
  language: string | null
  stars: number
  heightValue: number
  pushedAt: string | null
}

export interface City {
  username: string
  name: string | null
  avatarUrl: string
  heightMetric: HeightMetric
  repos: Repo[]
}
