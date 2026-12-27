import { useEffect, useMemo } from 'react'
import { CanvasTexture, MathUtils, SRGBColorSpace } from 'three'

import type { Skyline } from '@/lib/landscape'
import { createRandom } from '@/lib/random'

const WIDTH = 1024
const HEIGHT = 512
/** Do fundo para a frente: a fileira de trás é mais alta e mais apagada. */
const ROWS = [
  { color: '#131d3d', maxHeight: 0.95, windows: 0.05 },
  { color: '#0b1229', maxHeight: 0.72, windows: 0.12 },
]

function createSkylineTexture(seed: string) {
  const random = createRandom(seed)
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const context = canvas.getContext('2d')!

  for (const row of ROWS) {
    let x = 20 + random() * 60
    while (x < WIDTH - 80) {
      const width = 22 + random() * 44
      // Prédios mais altos no meio, como no centro de uma cidade
      const center = Math.sin((x / WIDTH) * Math.PI)
      const height =
        HEIGHT * row.maxHeight * (0.45 + center * (0.15 + random() * 0.4))
      const top = HEIGHT - height

      context.fillStyle = row.color
      context.fillRect(x, top, width, height)
      if (random() < 0.2) context.fillRect(x + width / 2 - 1, top - 26, 3, 26)

      context.fillStyle = '#ffcf7d'
      for (let windowY = top + 8; windowY < HEIGHT; windowY += 9) {
        for (let windowX = x + 5; windowX < x + width - 5; windowX += 8) {
          if (random() < row.windows) context.fillRect(windowX, windowY, 3, 4)
        }
      }

      x += width + random() * 12
    }
  }

  // Apaga a base aos poucos, como se houvesse neblina no pé dos prédios
  const mist = context.createLinearGradient(0, HEIGHT, 0, HEIGHT * 0.55)
  mist.addColorStop(0, 'rgba(0, 0, 0, 1)')
  mist.addColorStop(0.35, 'rgba(0, 0, 0, 0.9)')
  mist.addColorStop(1, 'rgba(0, 0, 0, 0)')
  context.globalCompositeOperation = 'destination-out'
  context.fillStyle = mist
  context.fillRect(0, 0, WIDTH, HEIGHT)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

interface DistantCityProps extends Skyline {
  distance: number
}

function DistantCity({ angle, seed, distance }: DistantCityProps) {
  const texture = useMemo(() => createSkylineTexture(seed), [seed])
  useEffect(() => () => texture.dispose(), [texture])

  const radians = MathUtils.degToRad(angle)
  const radius = distance * 3
  const height = distance * 0.68

  return (
    <mesh
      position={[
        Math.cos(radians) * radius,
        // A base some na neblina, então desce até os prédios tocarem o chão
        height * 0.26,
        Math.sin(radians) * radius,
      ]}
      // Vira a imagem de frente para o centro da cidade
      rotation={[0, -radians - Math.PI / 2, 0]}
    >
      <planeGeometry args={[height * 2, height]} />
      <meshBasicMaterial
        map={texture}
        transparent
        depthWrite={false}
        fog={false}
      />
    </mesh>
  )
}

interface SkylinesProps {
  skylines: Skyline[]
  distance: number
}

/** Outras cidades no horizonte. São só imagens: de longe ninguém nota. */
export function Skylines({ skylines, distance }: SkylinesProps) {
  return skylines.map((skyline) => (
    <DistantCity key={skyline.seed} {...skyline} distance={distance} />
  ))
}
