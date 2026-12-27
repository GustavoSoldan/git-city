import { useEffect, useMemo } from 'react'
import { AdditiveBlending, CanvasTexture, SRGBColorSpace } from 'three'

import type { Point } from '@/lib/landscape'

import { type InstanceData, Instances } from './instances'

const POLE_COLOR = '#6a7284'
const LIGHT_COLOR = '#ffd58a'

function createGlowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const context = canvas.getContext('2d')!
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255, 200, 110, 0.55)')
  gradient.addColorStop(1, 'rgba(255, 200, 110, 0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

interface LampsProps {
  lamps: Point[]
}

/** Postes. A luz no chão é uma mancha pintada: luzes reais às dezenas travariam a cena. */
export function Lamps({ lamps }: LampsProps) {
  const texture = useMemo(createGlowTexture, [])
  useEffect(() => () => texture.dispose(), [texture])

  const { poles, bulbs, glows } = useMemo(() => {
    const at = (y: number): InstanceData[] =>
      lamps.map(({ x, z }) => ({ position: [x, y, z] }))
    return { poles: at(0.4), bulbs: at(1), glows: at(0.02) }
  }, [lamps])

  return (
    <>
      <Instances items={poles}>
        <cylinderGeometry args={[0.03, 0.04, 1.1, 6]} />
        <meshStandardMaterial color={POLE_COLOR} roughness={0.8} />
      </Instances>
      <Instances items={bulbs}>
        <sphereGeometry args={[0.1, 10, 10]} />
        <meshBasicMaterial color={LIGHT_COLOR} fog={false} />
      </Instances>
      <Instances items={glows} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.5, 4.5]} />
        <meshBasicMaterial
          map={texture}
          transparent
          blending={AdditiveBlending}
          depthWrite={false}
          fog={false}
        />
      </Instances>
    </>
  )
}
