import { useEffect, useMemo } from 'react'
import { BackSide, CanvasTexture, SRGBColorSpace } from 'three'

import { createRandom } from '@/lib/random'

/** A névoa usa esta mesma cor, para o chão sumir no horizonte sem emenda. */
export const HORIZON_COLOR = '#1b2848'
const MIDDLE_COLOR = '#0a1330'
const TOP_COLOR = '#03071a'
const MOON_COLOR = '#f6f0dc'
const STAR_COUNT = 1400

function createSkyTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 512
  const context = canvas.getContext('2d')!

  // 0 é o topo do céu e 0.5 é a linha do horizonte
  const gradient = context.createLinearGradient(0, 0, 0, canvas.height)
  gradient.addColorStop(0, TOP_COLOR)
  gradient.addColorStop(0.44, MIDDLE_COLOR)
  gradient.addColorStop(0.5, HORIZON_COLOR)
  gradient.addColorStop(1, HORIZON_COLOR)
  context.fillStyle = gradient
  context.fillRect(0, 0, canvas.width, canvas.height)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

/** Espalha pontos pela metade de cima de uma esfera de raio 1. */
function createStarPositions() {
  const random = createRandom('estrelas')
  const positions = new Float32Array(STAR_COUNT * 3)

  for (let index = 0; index < STAR_COUNT; index++) {
    const angle = random() * Math.PI * 2
    const y = 0.03 + random() * 0.97
    const ring = Math.sqrt(1 - y * y)
    positions.set(
      [Math.cos(angle) * ring, y, Math.sin(angle) * ring],
      index * 3,
    )
  }

  return positions
}

const STAR_POSITIONS = createStarPositions()

interface SkyProps {
  /** Distância da câmera até a cidade; todo o céu é proporcional a ela. */
  distance: number
}

/** Uma esfera gigante em volta da cidade, pintada por dentro, com lua e estrelas. */
export function Sky({ distance }: SkyProps) {
  const texture = useMemo(createSkyTexture, [])
  useEffect(() => () => texture.dispose(), [texture])

  return (
    <>
      <mesh>
        <sphereGeometry args={[distance * 8, 32, 32]} />
        <meshBasicMaterial map={texture} side={BackSide} fog={false} />
      </mesh>

      <points scale={distance * 7}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[STAR_POSITIONS, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#dfe7ff"
          size={2.2}
          sizeAttenuation={false}
          fog={false}
        />
      </points>

      <mesh position={[distance * -3.6, distance * 0.6, distance * -4.8]}>
        <sphereGeometry args={[distance * 0.13, 32, 32]} />
        <meshBasicMaterial color={MOON_COLOR} fog={false} />
      </mesh>
    </>
  )
}
