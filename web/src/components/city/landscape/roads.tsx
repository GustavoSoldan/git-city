import { useMemo } from 'react'

import type { Rect } from '@/lib/city-layout'

import { Instances } from './instances'

const ROAD_COLOR = '#3f4450'
const LINE_COLOR = '#d8c98a'
const BRIDGE_COLOR = '#8b909c'
const FLAT: [number, number, number] = [-Math.PI / 2, 0, 0]

interface RoadsProps {
  roads: Rect[]
  lines: Rect[]
  bridge: Rect
}

export function Roads({ roads, lines, bridge }: RoadsProps) {
  const lineItems = useMemo(
    () =>
      lines.map(({ x, z, width, depth }) => ({
        position: [x, -0.01, z] as [number, number, number],
        scale: [width, depth, 1] as [number, number, number],
      })),
    [lines],
  )

  return (
    <>
      {roads.map(({ x, z, width, depth }) => (
        <mesh
          key={`${x}:${z}`}
          rotation={FLAT}
          position={[x, -0.04, z]}
          receiveShadow
        >
          <planeGeometry args={[width, depth]} />
          <meshStandardMaterial color={ROAD_COLOR} roughness={1} />
        </mesh>
      ))}

      <Instances items={lineItems} rotation={FLAT}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial color={LINE_COLOR} roughness={1} />
      </Instances>

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[bridge.x, 0.1, bridge.z + (side * bridge.depth) / 2]}
          castShadow
        >
          <boxGeometry args={[bridge.width, 0.4, 0.14]} />
          <meshStandardMaterial color={BRIDGE_COLOR} roughness={0.9} />
        </mesh>
      ))}
    </>
  )
}
