import { useEffect, useMemo } from 'react'

import type { BuildingPart, WindowStyle } from '@/lib/building-design'
import { createWindowTextures } from '@/lib/window-texture'

interface BuildingBlockProps {
  part: BuildingPart
  seed: string
  color: string
  trimColor: string
  windowStyle: WindowStyle
  litRatio: number
  isHighlighted: boolean
}

// Índices dos materiais que o Three.js usa em cada forma
const SIDES = { box: [0, 1, 4, 5], cylinder: [0] }
const CAPS = { box: [2, 3], cylinder: [1, 2] }

/** Um bloco com janelas e a borda da laje em cima. */
export function BuildingBlock({
  part,
  seed,
  color,
  trimColor,
  windowStyle,
  litRatio,
  isHighlighted,
}: BuildingBlockProps) {
  const { shape, width, depth, height, floors, y } = part
  const columns = shape === 'cylinder' ? 12 : 4

  const textures = useMemo(
    () =>
      createWindowTextures({
        seed,
        floors,
        columns,
        litRatio,
        color,
        style: windowStyle,
      }),
    [seed, floors, columns, litRatio, color, windowStyle],
  )

  useEffect(
    () => () => {
      textures.map.dispose()
      textures.emissiveMap.dispose()
    },
    [textures],
  )

  return (
    <group position={[0, y, 0]}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        {shape === 'box' ? (
          <boxGeometry args={[width, height, depth]} />
        ) : (
          <cylinderGeometry args={[width / 2, width / 2, height, 32]} />
        )}
        {SIDES[shape].map((index) => (
          <meshStandardMaterial
            key={index}
            attach={`material-${index}`}
            map={textures.map}
            emissiveMap={textures.emissiveMap}
            emissive="#ffffff"
            emissiveIntensity={isHighlighted ? 1.5 : 1}
            roughness={0.85}
          />
        ))}
        {CAPS[shape].map((index) => (
          <meshStandardMaterial
            key={index}
            attach={`material-${index}`}
            color={color}
            roughness={0.9}
          />
        ))}
      </mesh>

      <mesh position={[0, height, 0]} castShadow>
        {shape === 'box' ? (
          <boxGeometry args={[width + 0.1, 0.12, depth + 0.1]} />
        ) : (
          <cylinderGeometry
            args={[width / 2 + 0.05, width / 2 + 0.05, 0.12, 32]}
          />
        )}
        <meshStandardMaterial color={trimColor} roughness={0.9} />
      </mesh>
    </group>
  )
}
