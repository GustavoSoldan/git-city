import { type ReactNode, useLayoutEffect, useRef } from 'react'
import { Color, type InstancedMesh, Object3D } from 'three'

export interface InstanceData {
  position: [number, number, number]
  scale?: [number, number, number]
  color?: string
}

interface InstancesProps {
  items: InstanceData[]
  /** Rotação aplicada a todas as cópias. */
  rotation?: [number, number, number]
  castShadow?: boolean
  /** Uma geometria e um material, repetidos em cada cópia. */
  children: ReactNode
}

/** Desenha centenas de cópias do mesmo objeto de uma vez só, sem pesar. */
export function Instances({
  items,
  rotation = [0, 0, 0],
  castShadow = false,
  children,
}: InstancesProps) {
  const ref = useRef<InstancedMesh>(null)
  const [rotationX, rotationY, rotationZ] = rotation

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return

    const helper = new Object3D()
    const color = new Color()
    helper.rotation.set(rotationX, rotationY, rotationZ)

    items.forEach((item, index) => {
      helper.position.set(...item.position)
      helper.scale.set(...(item.scale ?? [1, 1, 1]))
      helper.updateMatrix()
      mesh.setMatrixAt(index, helper.matrix)
      if (item.color) mesh.setColorAt(index, color.set(item.color))
    })

    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [items, rotationX, rotationY, rotationZ])

  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, items.length]}
      frustumCulled={false}
      castShadow={castShadow}
    >
      {children}
    </instancedMesh>
  )
}
