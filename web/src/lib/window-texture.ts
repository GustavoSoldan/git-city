import { CanvasTexture, SRGBColorSpace } from 'three'

import type { WindowStyle } from './building-design'
import { createRandom } from './random'

const CELL = 24

/** Posição e tamanho da janela dentro da célula de 24x24: x, y, largura, altura. */
const WINDOW_AREAS: Record<WindowStyle, [number, number, number, number]> = {
  square: [6, 6, 12, 13],
  tall: [8, 2, 8, 20],
  band: [1, 7, 22, 10],
}

interface WindowTextureOptions {
  seed: string
  floors: number
  columns: number
  litRatio: number
  color: string
  style: WindowStyle
}

function createLayer(columns: number, floors: number, background: string) {
  const canvas = document.createElement('canvas')
  canvas.width = columns * CELL
  canvas.height = floors * CELL
  const context = canvas.getContext('2d')!
  context.fillStyle = background
  context.fillRect(0, 0, canvas.width, canvas.height)
  return { canvas, context }
}

function toTexture(canvas: HTMLCanvasElement) {
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

export function createWindowTextures({
  seed,
  floors,
  columns,
  litRatio,
  color,
  style,
}: WindowTextureOptions) {
  const random = createRandom(seed)
  const facade = createLayer(columns, floors, color)
  const light = createLayer(columns, floors, '#000000')
  const [offsetX, offsetY, width, height] = WINDOW_AREAS[style]

  for (let floor = 0; floor < floors; floor++) {
    for (let column = 0; column < columns; column++) {
      const area = [
        column * CELL + offsetX,
        floor * CELL + offsetY,
        width,
        height,
      ] as const
      const isLit = random() < litRatio

      facade.context.fillStyle = '#101a30'
      facade.context.fillRect(...area)

      if (isLit) {
        light.context.fillStyle = random() < 0.8 ? '#ffc861' : '#ffe9bd'
        light.context.fillRect(...area)
      }
    }
  }

  return { map: toTexture(facade.canvas), emissiveMap: toTexture(light.canvas) }
}
