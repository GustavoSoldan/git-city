import { Html } from '@react-three/drei'
import { type ThreeEvent, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { type Group, MathUtils } from 'three'

import { createBuildingDesign } from '@/lib/building-design'
import { type BuildingData, SIDEWALK_HEIGHT } from '@/lib/city-layout'

import { BuildingBlock } from './building-block'
import { BuildingRoof } from './building-roof'

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches

interface BuildingProps {
  building: BuildingData
  /** Segundos de espera antes de o prédio subir. */
  delay: number
  isSelected: boolean
  onSelect: (repoName: string) => void
}

export function Building({
  building,
  delay,
  isSelected,
  onSelect,
}: BuildingProps) {
  const { repo, x, z, width, height, litRatio } = building
  const groupRef = useRef<Group>(null)
  const elapsed = useRef(0)
  const [isHovered, setIsHovered] = useState(false)

  const design = useMemo(() => createBuildingDesign(building), [building])
  const topPart = design.parts[design.parts.length - 1]

  useEffect(() => {
    if (!isHovered) return
    document.body.style.cursor = 'pointer'
    return () => {
      document.body.style.cursor = ''
    }
  }, [isHovered])

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group || group.scale.y === 1) return
    elapsed.current += Math.min(delta, 0.1)
    const progress = MathUtils.clamp(elapsed.current - delay, 0, 1)
    group.scale.y = prefersReducedMotion
      ? 1
      : Math.max(0.001, 1 - Math.pow(1 - progress, 3))
  })

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation()
    // Soltar o mouse depois de girar a câmera não conta como clique
    if (event.delta > 5) return
    onSelect(repo.name)
  }

  function handlePointerOver(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation()
    setIsHovered(true)
  }

  return (
    <group position={[x, 0, z]}>
      <group
        ref={groupRef}
        scale={[1, 0.001, 1]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={() => setIsHovered(false)}
      >
        {design.parts.map((part, index) => (
          <BuildingBlock
            key={index}
            part={part}
            seed={`${repo.name}-${index}`}
            color={design.color}
            trimColor={design.trimColor}
            windowStyle={design.windowStyle}
            litRatio={litRatio}
            isHighlighted={isHovered || isSelected}
          />
        ))}
        <BuildingRoof design={design} top={topPart} />
      </group>

      {isSelected && (
        <mesh
          position={[0, SIDEWALK_HEIGHT + 0.03, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry
            args={[width * 0.78, width * 0.88, 4, 1, Math.PI / 4]}
          />
          <meshBasicMaterial color="#ffc861" />
        </mesh>
      )}

      {isHovered && (
        <Html
          position={[0, height + 1.4, 0]}
          center
          className="bg-card text-card-foreground pointer-events-none rounded-md border px-2 py-1 text-sm whitespace-nowrap"
        >
          {repo.name}
        </Html>
      )}
    </group>
  )
}
