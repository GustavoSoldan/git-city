import {
  type BuildingData,
  getCityBounds,
  LOT_SIZE,
  SIDEWALK_HEIGHT,
} from '@/lib/city-layout'

const GRASS_COLOR = '#33503f'
const ASPHALT_COLOR = '#3f4450'
const SIDEWALK_COLOR = '#8b909c'

const FLAT = [-Math.PI / 2, 0, 0] as const

interface GroundProps {
  buildings: BuildingData[]
  radius: number
}

/** Três camadas, de baixo para cima: grama, asfalto e uma calçada por prédio. */
export function Ground({ buildings, radius }: GroundProps) {
  const bounds = getCityBounds(buildings)

  return (
    <>
      <mesh rotation={FLAT} position={[0, -0.15, 0]} receiveShadow>
        <circleGeometry args={[radius, 64]} />
        <meshStandardMaterial color={GRASS_COLOR} roughness={1} />
      </mesh>

      <mesh rotation={FLAT} position={[bounds.x, 0, bounds.z]} receiveShadow>
        <planeGeometry args={[bounds.width, bounds.depth]} />
        <meshStandardMaterial color={ASPHALT_COLOR} roughness={1} />
      </mesh>

      {buildings.map(({ repo, x, z }) => (
        <mesh
          key={repo.name}
          position={[x, SIDEWALK_HEIGHT / 2, z]}
          receiveShadow
        >
          <boxGeometry
            args={[LOT_SIZE * 0.8, SIDEWALK_HEIGHT, LOT_SIZE * 0.8]}
          />
          <meshStandardMaterial color={SIDEWALK_COLOR} roughness={1} />
        </mesh>
      ))}
    </>
  )
}
