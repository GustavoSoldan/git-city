import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, type Group, SRGBColorSpace, Vector3 } from 'three'

import {
  type BuildingData,
  getEmptyLots,
  LOT_SIZE,
  SIDEWALK_HEIGHT,
} from '@/lib/city-layout'

const DIRT_COLOR = '#6f5b47'
const CONCRETE_COLOR = '#8d929c'
const POLE_COLOR = '#5b6271'
const BARRIER_COLOR = '#e8833a'

const LOT_WIDTH = LOT_SIZE * 0.8
const HALF_FENCE = LOT_WIDTH / 2 - 0.1

function createSignTexture(lines: string[]) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const context = canvas.getContext('2d')!

  context.fillStyle = '#ffc83d'
  context.fillRect(0, 0, 512, 256)

  // Listras diagonais de obra em cima e embaixo
  context.fillStyle = '#1d1d1f'
  for (const y of [0, 222]) {
    for (let x = -40; x < 512; x += 56) {
      context.beginPath()
      context.moveTo(x, y + 34)
      context.lineTo(x + 28, y + 34)
      context.lineTo(x + 56, y)
      context.lineTo(x + 28, y)
      context.fill()
    }
  }

  context.font = '800 72px system-ui, sans-serif'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  lines.forEach((line, index) => {
    context.fillText(line, 256, 94 + index * 70, 470)
  })

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

interface SignProps {
  lines: string[]
  y: number
}

/** A placa gira junto com a câmera, para dar para ler de qualquer lado. */
function Sign({ lines, y }: SignProps) {
  const text = lines.join('\n')
  const texture = useMemo(() => createSignTexture(text.split('\n')), [text])
  useEffect(() => () => texture.dispose(), [texture])

  const ref = useRef<Group>(null)
  const position = useMemo(() => new Vector3(), [])

  useFrame(({ camera }) => {
    if (!ref.current) return
    ref.current.getWorldPosition(position)
    // Gira só no eixo vertical, então a placa nunca entorta
    ref.current.rotation.y = Math.atan2(
      camera.position.x - position.x,
      camera.position.z - position.z,
    )
  })

  return (
    <group ref={ref}>
      {[-0.8, 0.8].map((x) => (
        <mesh key={x} position={[x, y / 2, -0.04]}>
          <boxGeometry args={[0.08, y, 0.06]} />
          <meshStandardMaterial color={POLE_COLOR} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, y, 0]}>
        <planeGeometry args={[2.4, 1.2]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </group>
  )
}

/** Pilares e lajes de um prédio que ainda está subindo. */
function BuildingFrame() {
  return (
    <group>
      {[0.7, 1.4].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.7, 0.1, 1.7]} />
          <meshStandardMaterial color={CONCRETE_COLOR} roughness={1} />
        </mesh>
      ))}
      {[-0.75, 0.75].flatMap((x) =>
        [-0.75, 0.75].map((z) => (
          <mesh key={`${x}:${z}`} position={[x, 0.95, z]} castShadow>
            <boxGeometry args={[0.12, 1.9, 0.12]} />
            <meshStandardMaterial color={CONCRETE_COLOR} roughness={1} />
          </mesh>
        )),
      )}
    </group>
  )
}

interface ConstructionLotsProps {
  buildings: BuildingData[]
}

/** Lotes sem prédio: metade só com a placa, metade com a obra começada. */
export function ConstructionLots({ buildings }: ConstructionLotsProps) {
  const lots = useMemo(() => getEmptyLots(buildings), [buildings])

  return lots.map(({ x, z }, index) => {
    const isBuilding = index % 2 === 0

    return (
      <group key={`${x}:${z}`} position={[x, SIDEWALK_HEIGHT, z]}>
        <mesh position={[0, -SIDEWALK_HEIGHT / 2, 0]} receiveShadow>
          <boxGeometry args={[LOT_WIDTH, SIDEWALK_HEIGHT, LOT_WIDTH]} />
          <meshStandardMaterial color={DIRT_COLOR} roughness={1} />
        </mesh>

        {[-1, 1].map((side) => (
          <group key={side}>
            <mesh position={[0, 0.2, side * HALF_FENCE]} castShadow>
              <boxGeometry args={[HALF_FENCE * 2, 0.14, 0.05]} />
              <meshStandardMaterial color={BARRIER_COLOR} roughness={0.8} />
            </mesh>
            <mesh position={[side * HALF_FENCE, 0.2, 0]} castShadow>
              <boxGeometry args={[0.05, 0.14, HALF_FENCE * 2]} />
              <meshStandardMaterial color={BARRIER_COLOR} roughness={0.8} />
            </mesh>
          </group>
        ))}

        {isBuilding ? (
          <>
            <BuildingFrame />
            <Sign lines={['UNDER', 'CONSTRUCTION']} y={2.7} />
          </>
        ) : (
          <Sign lines={['COMING', 'SOON']} y={1.5} />
        )}
      </group>
    )
  })
}
