import { Color } from 'three'

import { type BuildingData, FLOOR_HEIGHT } from './city-layout'
import { createRandom } from './random'

export type WindowStyle = 'square' | 'tall' | 'band'
export type Rooftop = 'none' | 'tank' | 'machines' | 'antenna'

/** Um bloco do prédio. Prédios escalonados são feitos de vários, empilhados. */
export interface BuildingPart {
  shape: 'box' | 'cylinder'
  width: number
  depth: number
  height: number
  floors: number
  /** Altura em que o bloco começa. */
  y: number
}

export interface BuildingDesign {
  parts: BuildingPart[]
  windowStyle: WindowStyle
  color: string
  trimColor: string
  rooftop: Rooftop
}

const HOUSE_MAX_FLOORS = 5
const TOWER_MIN_FLOORS = 12

function pick<T>(random: () => number, options: readonly T[]): T {
  return options[Math.floor(random() * options.length)]
}

function shade(color: string, amount: number): string {
  return `#${new Color(color).multiplyScalar(amount).getHexString()}`
}

function createSteppedParts(width: number, floors: number): BuildingPart[] {
  const baseFloors = Math.ceil(floors * 0.5)
  const middleFloors = Math.ceil((floors - baseFloors) * 0.6)
  const tiers = [
    { floors: baseFloors, scale: 1 },
    { floors: middleFloors, scale: 0.76 },
    { floors: floors - baseFloors - middleFloors, scale: 0.52 },
  ]

  let y = 0
  return tiers.map((tier) => {
    const height = tier.floors * FLOOR_HEIGHT
    const size = width * tier.scale
    const part: BuildingPart = {
      shape: 'box',
      width: size,
      depth: size,
      height,
      floors: tier.floors,
      y,
    }
    y += height
    return part
  })
}

/** Sorteia a aparência a partir do nome, então cada repositório tem sempre o mesmo prédio. */
export function createBuildingDesign(building: BuildingData): BuildingDesign {
  const { repo, floors, height, width, color } = building
  const random = createRandom(repo.name)
  const isHouse = floors <= HOUSE_MAX_FLOORS
  const isTower = floors >= TOWER_MIN_FLOORS

  const shape = isHouse
    ? pick(random, ['block', 'slab'] as const)
    : isTower
      ? pick(random, ['block', 'stepped', 'stepped', 'round'] as const)
      : pick(random, ['block', 'slab', 'slab', 'round'] as const)

  const single: BuildingPart = {
    shape: shape === 'round' ? 'cylinder' : 'box',
    width,
    depth: width,
    height,
    floors,
    y: 0,
  }
  if (shape === 'slab') {
    const side = random() < 0.5 ? 'width' : 'depth'
    single[side] = width * 0.62
  }

  const tone = shade(color, 0.85 + random() * 0.3)

  return {
    parts: shape === 'stepped' ? createSteppedParts(width, floors) : [single],
    windowStyle: pick(random, ['square', 'tall', 'band'] as const),
    color: tone,
    trimColor: shade(tone, 0.55),
    rooftop: isTower
      ? pick(random, ['antenna', 'antenna', 'machines'] as const)
      : pick(random, ['tank', 'machines', 'none'] as const),
  }
}
