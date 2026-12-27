import { useThree } from '@react-three/fiber'
import { useLayoutEffect } from 'react'
import { PerspectiveCamera } from 'three'

/** A partir daqui o texto fica ao lado da cidade, e não em cima (o `lg` do Tailwind). */
export const WIDE_SCREEN = 1024

/** Empurra a cidade para a direita, ou para baixo em telas estreitas. */
export function ShowcaseFraming() {
  const camera = useThree((state) => state.camera)
  const { width, height } = useThree((state) => state.size)

  useLayoutEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return
    const isWide = width >= WIDE_SCREEN
    camera.setViewOffset(
      width,
      height,
      isWide ? width * -0.22 : 0,
      isWide ? 0 : height * -0.2,
      width,
      height,
    )
    return () => camera.clearViewOffset()
  }, [camera, width, height])

  return null
}
