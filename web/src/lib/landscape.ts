import {
  type BuildingData,
  CITY_PARK,
  getCityBounds,
  type Rect,
  SIDEWALK_HEIGHT,
} from './city-layout'
import { createRandom } from './random'

export const ROAD_WIDTH = 1.8
export const RIVER_WIDTH = 4.2
const GRASS_Y = -0.15

export interface Point {
  x: number
  z: number
}

export interface Tree extends Point {
  /** Altura do chão onde ela está plantada. */
  y: number
  scale: number
  /** De 0 a 1, escolhe o tom de verde. */
  tone: number
}

export interface Lake extends Point {
  radiusX: number
  radiusZ: number
}

export interface Skyline {
  /** Direção em volta da cidade, em graus. */
  angle: number
  seed: string
}

export interface LandscapeData {
  roads: Rect[]
  roadLines: Rect[]
  lamps: Point[]
  river: Point[]
  bridge: Rect
  lake: Lake
  trees: Tree[]
  skylines: Skyline[]
}

const SKYLINES: Skyline[] = [
  { angle: -149, seed: 'oeste' },
  { angle: -90, seed: 'norte' },
  { angle: 0, seed: 'leste' },
  { angle: 78, seed: 'sul' },
  { angle: 142, seed: 'serra' },
]

function isInside({ x, z }: Point, rect: Rect, margin: number): boolean {
  return (
    Math.abs(x - rect.x) < rect.width / 2 + margin &&
    Math.abs(z - rect.z) < rect.depth / 2 + margin
  )
}

/** Quatro estradas retas, uma saindo de cada lado da cidade. */
function createRoads(city: Rect, reach: number): Rect[] {
  const lengthX = reach - city.width / 2
  const lengthZ = reach - city.depth / 2
  const offsetX = city.width / 2 + lengthX / 2
  const offsetZ = city.depth / 2 + lengthZ / 2

  return [
    { x: city.x + offsetX, z: city.z, width: lengthX, depth: ROAD_WIDTH },
    { x: city.x - offsetX, z: city.z, width: lengthX, depth: ROAD_WIDTH },
    { x: city.x, z: city.z + offsetZ, width: ROAD_WIDTH, depth: lengthZ },
    { x: city.x, z: city.z - offsetZ, width: ROAD_WIDTH, depth: lengthZ },
  ]
}

/** Pontos a cada `step` ao longo da estrada, deslocados `side` para o lado. */
function getPointsAlong(
  road: Rect,
  city: Rect,
  step: number,
  length: number,
  getSide: (index: number) => number,
): Point[] {
  const isHorizontal = road.width > road.depth
  const direction = isHorizontal
    ? Math.sign(road.x - city.x)
    : Math.sign(road.z - city.z)
  const start = (isHorizontal ? city.width : city.depth) / 2
  const count = Math.floor(length / step)

  return Array.from({ length: count }, (_, index) => {
    const along = direction * (start + (index + 0.5) * step)
    const side = getSide(index)
    return isHorizontal
      ? { x: city.x + along, z: road.z + side }
      : { x: road.x + side, z: city.z + along }
  })
}

/**
 * Decide onde fica cada coisa em volta da cidade. Só faz contas, não desenha.
 * As medidas partem do tamanho da cidade, então serve para 1 ou 60 prédios.
 */
export function createLandscape(
  buildings: BuildingData[],
  distance: number,
): LandscapeData {
  const random = createRandom('paisagem')
  const city = getCityBounds(buildings)
  const halfWidth = city.width / 2
  const halfDepth = city.depth / 2
  const reach = distance * 5

  const roads = createRoads(city, reach)
  const roadLines = roads.flatMap((road) => {
    const isHorizontal = road.width > road.depth
    return getPointsAlong(road, city, 2, distance * 2.5, () => 0).map(
      (point) => ({
        ...point,
        width: isHorizontal ? 0.9 : 0.1,
        depth: isHorizontal ? 0.1 : 0.9,
      }),
    )
  })

  // O rio desce pelo lado esquerdo; a soma de duas ondas deixa a curva irregular
  const getRiverX = (z: number) =>
    city.x -
    halfWidth -
    9 +
    Math.sin((z - city.z) / 9) * 2 +
    Math.sin((z - city.z) / 23) * 3
  const river: Point[] = []
  for (let z = city.z - reach; z <= city.z + reach; z += 1.5) {
    river.push({ x: getRiverX(z), z })
  }

  const bridge: Rect = {
    x: getRiverX(city.z),
    z: city.z,
    width: RIVER_WIDTH + 2.4,
    depth: ROAD_WIDTH,
  }

  const lake: Lake = {
    x: city.x + halfWidth + 10,
    z: city.z - halfDepth - 4,
    radiusX: 7,
    radiusZ: 5,
  }

  const isFree = (point: Point) =>
    !isInside(point, city, 1) &&
    !roads.some((road) => isInside(point, road, 1)) &&
    Math.abs(point.x - getRiverX(point.z)) > RIVER_WIDTH / 2 + 1.4 &&
    Math.hypot(
      (point.x - lake.x) / lake.radiusX,
      (point.z - lake.z) / lake.radiusZ,
    ) > 1.35

  const createTree = (point: Point): Tree => ({
    ...point,
    y: GRASS_Y,
    scale: 0.7 + random() * 0.8,
    tone: random(),
  })

  const trees: Tree[] = []
  for (let attempt = 0; attempt < 2600; attempt++) {
    const angle = random() * Math.PI * 2
    const radius = random() * distance * 2.8
    const point = {
      x: city.x + Math.cos(angle) * radius,
      z: city.z + Math.sin(angle) * radius,
    }
    // As ondas criam manchas de bosque com clareiras no meio
    const density = Math.sin(point.x * 0.23 + 1) + Math.cos(point.z * 0.19)
    if (random() * 1.6 < density + 0.35 && isFree(point)) {
      trees.push(createTree(point))
    }
  }

  // Um anel mais fechado de árvores faz do lago um parque natural
  for (let index = 0; index < 70; index++) {
    const angle = random() * Math.PI * 2
    const spread = 1.4 + random() * 0.7
    const point = {
      x: lake.x + Math.cos(angle) * lake.radiusX * spread,
      z: lake.z + Math.sin(angle) * lake.radiusZ * spread,
    }
    if (isFree(point)) trees.push(createTree(point))
  }

  // No parque da cidade, as árvores ficam nas pontas e a fonte no meio
  for (const sideX of [-1, 1]) {
    for (const offsetZ of [-2.5, -1.6, 1.6, 2.5]) {
      trees.push({
        x: CITY_PARK.x + sideX * (0.9 + random() * 0.1),
        z: CITY_PARK.z + offsetZ + (random() - 0.5) * 0.3,
        y: SIDEWALK_HEIGHT,
        scale: 0.65 + random() * 0.35,
        tone: random(),
      })
    }
  }

  const roadLamps = roads.flatMap((road) =>
    getPointsAlong(road, city, 5, distance * 2.5, (index) =>
      index % 2 === 0 ? ROAD_WIDTH / 2 + 0.3 : -ROAD_WIDTH / 2 - 0.3,
    ),
  )
  const parkLamps = [-1, 1].map((side) => ({
    x: CITY_PARK.x + side * 1.05,
    z: CITY_PARK.z + side * 0.75,
  }))

  return {
    roads,
    roadLines,
    lamps: [...roadLamps, ...parkLamps],
    river,
    bridge,
    lake,
    trees,
    skylines: SKYLINES,
  }
}
