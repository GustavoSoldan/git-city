import { CITY_PARK, SIDEWALK_HEIGHT } from '@/lib/city-layout'

const LAWN_COLOR = '#3f7049'
const PATH_COLOR = '#8f8875'
const STONE_COLOR = '#9aa0ab'
const WATER_COLOR = '#4d92c9'
const WOOD_COLOR = '#7a5a40'
const FLAT = [-Math.PI / 2, 0, 0] as const

/** A praça no centro. As árvores e os postes vêm de lib/landscape.ts. */
export function CityPark() {
  const { x, z, width, depth } = CITY_PARK

  return (
    <group position={[x, SIDEWALK_HEIGHT, z]}>
      <mesh position={[0, -SIDEWALK_HEIGHT / 2, 0]} receiveShadow>
        <boxGeometry args={[width, SIDEWALK_HEIGHT, depth]} />
        <meshStandardMaterial color={LAWN_COLOR} roughness={1} />
      </mesh>

      <mesh rotation={FLAT} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[0.5, depth]} />
        <meshStandardMaterial color={PATH_COLOR} roughness={1} />
      </mesh>
      <mesh rotation={FLAT} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[1.05, 32]} />
        <meshStandardMaterial color={PATH_COLOR} roughness={1} />
      </mesh>

      <mesh position={[0, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.6, 0.22, 24]} />
        <meshStandardMaterial color={STONE_COLOR} roughness={0.9} />
      </mesh>
      <mesh rotation={FLAT} position={[0, 0.24, 0]}>
        <circleGeometry args={[0.45, 24]} />
        <meshStandardMaterial color={WATER_COLOR} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.09, 0.5, 12]} />
        <meshStandardMaterial color={STONE_COLOR} roughness={0.9} />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.42, 0.1, side * -1.6]} castShadow>
          <boxGeometry args={[0.18, 0.16, 0.7]} />
          <meshStandardMaterial color={WOOD_COLOR} roughness={1} />
        </mesh>
      ))}
    </group>
  )
}
