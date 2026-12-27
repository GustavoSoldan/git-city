import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

interface FreezeShadowsProps {
  /** Segundos até os prédios terminarem de subir. */
  after: number
}

/** Depois que a cidade para de crescer, as sombras não mudam e não precisam ser refeitas. */
export function FreezeShadows({ after }: FreezeShadowsProps) {
  const elapsed = useRef(0)

  useFrame(({ gl }, delta) => {
    if (!gl.shadowMap.autoUpdate) return
    elapsed.current += Math.min(delta, 0.1)
    if (elapsed.current > after) gl.shadowMap.autoUpdate = false
  })

  return null
}
