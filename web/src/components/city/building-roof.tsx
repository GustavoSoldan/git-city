import type { BuildingDesign, BuildingPart } from '@/lib/building-design'

const METAL_COLOR = '#8a94a8'
const BEACON_COLOR = '#ff4d4d'

interface BuildingRoofProps {
  design: BuildingDesign
  /** O bloco mais alto, onde o telhado se apoia. */
  top: BuildingPart
}

export function BuildingRoof({ design, top }: BuildingRoofProps) {
  const { rooftop } = design
  const { width, depth } = top
  const y = top.y + top.height + 0.06

  if (rooftop === 'tank') {
    return (
      <mesh position={[width * 0.15, y + 0.25, depth * -0.12]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.5, 16]} />
        <meshStandardMaterial color={METAL_COLOR} roughness={0.7} />
      </mesh>
    )
  }

  if (rooftop === 'machines') {
    return (
      <group position={[0, y, 0]}>
        <mesh position={[width * -0.18, 0.14, depth * 0.15]} castShadow>
          <boxGeometry args={[width * 0.3, 0.28, depth * 0.3]} />
          <meshStandardMaterial color={METAL_COLOR} roughness={0.7} />
        </mesh>
        <mesh position={[width * 0.2, 0.09, depth * -0.18]} castShadow>
          <boxGeometry args={[width * 0.22, 0.18, depth * 0.22]} />
          <meshStandardMaterial color={METAL_COLOR} roughness={0.7} />
        </mesh>
      </group>
    )
  }

  if (rooftop === 'antenna') {
    return (
      <group position={[0, y, 0]}>
        <mesh position={[0, 0.8, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.06, 1.6, 8]} />
          <meshStandardMaterial color={METAL_COLOR} roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.65, 0]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshBasicMaterial color={BEACON_COLOR} />
        </mesh>
      </group>
    )
  }

  return null
}
