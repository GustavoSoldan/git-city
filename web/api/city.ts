import type { City } from '../src/models/city.type'

/**
 * Função serverless: roda no servidor quando alguém chama /api/city?username=...
 * Existe para guardar o GITHUB_TOKEN, que nunca pode chegar ao navegador.
 */

const API_URL = 'https://api.github.com'
const MAX_REPOS = 60
const TIMEOUT = 15_000
const USERNAME_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}$/

const CITY_QUERY = `
  query ($login: String!, $first: Int!) {
    repositoryOwner(login: $login) {
      login
      avatarUrl
      ... on User { name }
      ... on Organization { name }
      repositories(
        first: $first
        isFork: false
        privacy: PUBLIC
        ownerAffiliations: OWNER
        orderBy: { field: PUSHED_AT, direction: DESC }
      ) {
        nodes {
          name
          description
          url
          stargazerCount
          pushedAt
          primaryLanguage { name }
          defaultBranchRef {
            target { ... on Commit { history { totalCount } } }
          }
        }
      }
    }
  }
`

interface GraphqlResponse {
  data?: {
    repositoryOwner: {
      login: string
      name?: string | null
      avatarUrl: string
      repositories: {
        nodes: Array<{
          name: string
          description: string | null
          url: string
          stargazerCount: number
          pushedAt: string | null
          primaryLanguage: { name: string } | null
          defaultBranchRef: {
            target: { history?: { totalCount: number } }
          } | null
        }>
      }
    } | null
  }
  errors?: Array<{ type?: string; message: string }>
}

interface RestUser {
  login: string
  name: string | null
  avatar_url: string
}

interface RestRepo {
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  size: number
  pushed_at: string | null
  fork: boolean
}

/** Erro com uma mensagem que pode ser mostrada na tela. */
class PublicError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

const notFoundError = () =>
  new PublicError(404, 'Usuário não encontrado no GitHub')

const rateLimitError = () =>
  new PublicError(
    429,
    'O limite de consultas ao GitHub acabou. Tente de novo mais tarde.',
  )

const unexpectedError = () =>
  new PublicError(502, 'O GitHub não respondeu como esperado')

export async function GET(request: Request): Promise<Response> {
  try {
    const username = new URL(request.url).searchParams.get('username') ?? ''
    if (!USERNAME_PATTERN.test(username)) {
      throw new PublicError(400, 'Usuário do GitHub inválido')
    }

    const token = process.env.GITHUB_TOKEN
    const city = token
      ? await getCityWithCommits(username, token)
      : await getCityWithSize(username)

    return Response.json(city, {
      headers: {
        // A hospedagem guarda a resposta por 1 hora. Depois disso, ainda entrega
        // a versão antiga enquanto busca a nova, por até 1 dia.
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    })
  } catch (error) {
    if (!(error instanceof PublicError)) console.error(error)
    const { status, message } =
      error instanceof PublicError ? error : unexpectedError()

    return Response.json(
      { message },
      { status, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}

/** GraphQL traz os commits de todos os repositórios numa chamada, mas exige token. */
async function getCityWithCommits(
  username: string,
  token: string,
): Promise<City> {
  const { data, errors } = await requestGithub<GraphqlResponse>('/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      query: CITY_QUERY,
      variables: { login: username, first: MAX_REPOS },
    }),
  })

  if (errors?.some((error) => error.type === 'RATE_LIMITED')) {
    throw rateLimitError()
  }
  if (!data) {
    console.error(errors)
    throw unexpectedError()
  }

  const owner = data.repositoryOwner
  if (!owner) throw notFoundError()

  return {
    username: owner.login,
    name: owner.name ?? null,
    avatarUrl: owner.avatarUrl,
    heightMetric: 'commits',
    repos: owner.repositories.nodes.map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.url,
      language: repo.primaryLanguage?.name ?? null,
      stars: repo.stargazerCount,
      heightValue: repo.defaultBranchRef?.target.history?.totalCount ?? 0,
      pushedAt: repo.pushedAt,
    })),
  }
}

/** Sem token, contar commits custaria uma chamada por repositório, daí usar o tamanho. */
async function getCityWithSize(username: string): Promise<City> {
  const [user, repos] = await Promise.all([
    requestGithub<RestUser>(`/users/${username}`),
    requestGithub<RestRepo[]>(
      `/users/${username}/repos?per_page=100&sort=pushed`,
    ),
  ])

  return {
    username: user.login,
    name: user.name,
    avatarUrl: user.avatar_url,
    heightMetric: 'size',
    repos: repos
      .filter((repo) => !repo.fork)
      .slice(0, MAX_REPOS)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        language: repo.language,
        stars: repo.stargazers_count,
        heightValue: repo.size,
        pushedAt: repo.pushed_at,
      })),
  }
}

async function requestGithub<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    signal: AbortSignal.timeout(TIMEOUT),
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'git-city',
      ...init?.headers,
    },
  })

  if (response.ok) return response.json() as Promise<T>
  if (response.status === 404) throw notFoundError()
  if (response.status === 403 || response.status === 429) throw rateLimitError()

  console.error(`GitHub respondeu ${response.status} em ${path}`)
  throw unexpectedError()
}
