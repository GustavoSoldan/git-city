import { useEffect, useMemo } from 'react'
import { BufferGeometry, Float32BufferAttribute, Shape, Vector2 } from 'three'

import { type Lake, type Point, RIVER_WIDTH } from '@/lib/landscape'

const WATER_COLOR = '#2f6ea6'
const SHORE_COLOR = '#6b6f5c'
const SHORE_Y = -0.12
const WATER_Y = -0.09

/** Uma fita deitada no chão que acompanha os pontos. */
function createRibbon(points: Point[], width: number) {
  const positions: number[] = []
  const normals: number[] = []
  const indices: number[] = []

  points.forEach(({ x, z }, index) => {
    positions.push(x - width / 2, 0, z, x + width / 2, 0, z)
    normals.push(0, 1, 0, 0, 1, 0)
    if (index === 0) return
    const current = index * 2
    indices.push(current - 2, current, current - 1)
    indices.push(current - 1, current, current + 1)
  })

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  geometry.setIndex(indices)
  return geometry
}

/** Um círculo com a borda ondulada, para a margem não parecer desenhada a compasso. */
function createLakeShape({ radiusX, radiusZ }: Lake, margin: number) {
  const points = Array.from({ length: 64 }, (_, index) => {
    const angle = (index / 64) * Math.PI * 2
    const wobble = 1 + Math.sin(angle * 3) * 0.1 + Math.cos(angle * 5) * 0.05
    return new Vector2(
      Math.cos(angle) * (radiusX * wobble + margin),
      Math.sin(angle) * (radiusZ * wobble + margin),
    )
  })
  return new Shape(points)
}

interface WaterProps {
  river: Point[]
  lake: Lake
}

export function Water({ river, lake }: WaterProps) {
  const geometries = useMemo(
    () => ({
      shore: createRibbon(river, RIVER_WIDTH + 1),
      water: createRibbon(river, RIVER_WIDTH),
    }),
    [river],
  )
  const shapes = useMemo(
    () => ({
      shore: createLakeShape(lake, 0.5),
      water: createLakeShape(lake, 0),
    }),
    [lake],
  )

  useEffect(
    () => () => {
      geometries.shore.dispose()
      geometries.water.dispose()
    },
    [geometries],
  )

  return (
    <>
      <mesh geometry={geometries.shore} position={[0, SHORE_Y, 0]}>
        <meshStandardMaterial color={SHORE_COLOR} roughness={1} />
      </mesh>
      <mesh geometry={geometries.water} position={[0, WATER_Y, 0]}>
        <meshStandardMaterial color={WATER_COLOR} roughness={0.3} />
      </mesh>

      <mesh
        position={[lake.x, SHORE_Y, lake.z]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <shapeGeometry args={[shapes.shore]} />
        <meshStandardMaterial color={SHORE_COLOR} roughness={1} />
      </mesh>
      <mesh
        position={[lake.x, WATER_Y, lake.z]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <shapeGeometry args={[shapes.water]} />
        <meshStandardMaterial color={WATER_COLOR} roughness={0.3} />
      </mesh>
    </>
  )
}
