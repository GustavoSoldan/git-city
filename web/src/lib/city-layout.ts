import type { Repo } from '@/models/city.type'

import { getLanguageColor } from './languages'
import { daysSince } from './utils'

export interface BuildingData {
  repo: Repo
  color: string
  x: number
  z: number
  width: number
  height: number
  floors: number
  /** Fração de janelas acesas, de 0 a 1. */
  litRatio: number
}

export const LOT_SIZE = 3.4
export const SIDEWALK_HEIGHT = 0.1
/** Casas da espiral reservadas para o parque: as duas ao lado do prédio central. */
const PARK_SPOTS = [1, 2]
const MIN_HEIGHT = 1
const MAX_HEIGHT = 14
export const FLOOR_HEIGHT = 0.5

function getLitRatio(pushedAt: string | null): number {
  const days = daysSince(pushedAt)
  if (days <= 7) return 0.85
  if (days <= 30) return 0.6
  if (days <= 180) return 0.35
  if (days <= 365) return 0.15
  return 0.03
}

/** Posições numa espiral quadrada: a primeira é o centro, as seguintes se afastam. */
function getSpiralPositions(count: number): Array<[number, number]> {
  const positions: Array<[number, number]> = []
  let x = 0
  let z = 0
  let dx = 1
  let dz = 0
  let stepsInSide = 1

  while (positions.length < count) {
    for (let side = 0; side < 2; side++) {
      for (let step = 0; step < stepsInSide; step++) {
        positions.push([x, z])
        x += dx
        z += dz
      }
      ;[dx, dz] = [-dz, dx]
    }
    stepsInSide++
  }

  return positions.slice(0, count)
}

export function buildCity(repos: Repo[]): BuildingData[] {
  const sorted = [...repos].sort((a, b) => b.heightValue - a.heightValue)
  const highest = Math.max(1, sorted[0]?.heightValue ?? 1)
  const positions = getSpiralPositions(
    sorted.length + PARK_SPOTS.length,
  ).filter((_, index) => !PARK_SPOTS.includes(index))

  return sorted.map((repo, index) => {
    // A potência evita que um repositório gigante achate todos os outros
    const scale = Math.pow(repo.heightValue / highest, 0.4)
    const floors = Math.round(
      (MIN_HEIGHT + scale * (MAX_HEIGHT - MIN_HEIGHT)) / FLOOR_HEIGHT,
    )

    return {
      repo,
      color: getLanguageColor(repo.language),
      x: positions[index][0] * LOT_SIZE,
      z: positions[index][1] * LOT_SIZE,
      width: Math.min(2.5, 1.6 + Math.log10(repo.stars + 1) * 0.2),
      height: floors * FLOOR_HEIGHT,
      floors,
      litRatio: getLitRatio(repo.pushedAt),
    }
  })
}

export function getCityRadius(buildings: BuildingData[]): number {
  return Math.max(
    LOT_SIZE * 1.5,
    ...buildings.map(({ x, z }) => Math.hypot(x, z) + LOT_SIZE),
  )
}

/** Um retângulo no chão, definido pelo centro e pelo tamanho. */
export interface Rect {
  x: number
  z: number
  width: number
  depth: number
}

const PARK_LOTS = getSpiralPositions(3)
  .filter((_, index) => PARK_SPOTS.includes(index))
  .map(([x, z]) => ({ x: x * LOT_SIZE, z: z * LOT_SIZE }))

/** O parque ocupa dois lotes e o pedaço de rua entre eles. */
export const CITY_PARK: Rect = {
  x: (PARK_LOTS[0].x + PARK_LOTS[1].x) / 2,
  z: (PARK_LOTS[0].z + PARK_LOTS[1].z) / 2,
  width: LOT_SIZE * 0.8,
  depth: LOT_SIZE * 1.8,
}

function getLotLimits(buildings: BuildingData[]) {
  const lots = [...buildings, ...PARK_LOTS]
  const xs = lots.map(({ x }) => x)
  const zs = lots.map(({ z }) => z)
  return {
    minX: Math.min(...xs),
    maxX: Math.max(...xs),
    minZ: Math.min(...zs),
    maxZ: Math.max(...zs),
  }
}

/** A área asfaltada da cidade: todos os lotes e uma rua em volta. */
export function getCityBounds(buildings: BuildingData[]): Rect {
  const { minX, maxX, minZ, maxZ } = getLotLimits(buildings)
  return {
    x: (minX + maxX) / 2,
    z: (minZ + maxZ) / 2,
    width: maxX - minX + LOT_SIZE * 1.2,
    depth: maxZ - minZ + LOT_SIZE * 1.2,
  }
}

/** Lotes dentro da área asfaltada que ainda não têm prédio nem parque. */
export function getEmptyLots(
  buildings: BuildingData[],
): Array<{ x: number; z: number }> {
  const { minX, maxX, minZ, maxZ } = getLotLimits(buildings)
  // Arredonda para comparar sem erro de casas decimais
  const toKey = (x: number, z: number) =>
    `${Math.round(x / LOT_SIZE)}:${Math.round(z / LOT_SIZE)}`
  const taken = new Set(
    [...buildings, ...PARK_LOTS].map(({ x, z }) => toKey(x, z)),
  )

  const emptyLots = []
  for (let x = minX; x <= maxX + 0.01; x += LOT_SIZE) {
    for (let z = minZ; z <= maxZ + 0.01; z += LOT_SIZE) {
      if (!taken.has(toKey(x, z))) emptyLots.push({ x, z })
    }
  }
  return emptyLots
}
