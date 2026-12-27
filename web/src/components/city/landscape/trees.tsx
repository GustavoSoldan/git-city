import { useMemo } from 'react'
import { Color } from 'three'

import type { Tree } from '@/lib/landscape'

import { type InstanceData, Instances } from './instances'

const TRUNK_COLOR = '#5a4636'
const DARK_LEAF = new Color('#2f6b45')
const LIGHT_LEAF = new Color('#6da35a')

interface TreesProps {
  trees: Tree[]
}

export function Trees({ trees }: TreesProps) {
  const { trunks, crowns } = useMemo(() => {
    const trunks: InstanceData[] = []
    const crowns: InstanceData[] = []

    for (const { x, y, z, scale, tone } of trees) {
      trunks.push({
        position: [x, y + 0.2 * scale, z],
        scale: [scale, scale, scale],
      })
      crowns.push({
        position: [x, y + 0.85 * scale, z],
        scale: [scale, scale * (1 + tone * 0.35), scale],
        color: `#${DARK_LEAF.clone().lerp(LIGHT_LEAF, tone).getHexString()}`,
      })
    }

    return { trunks, crowns }
  }, [trees])

  return (
    <>
      <Instances items={trunks}>
        <cylinderGeometry args={[0.06, 0.09, 0.5, 6]} />
        <meshStandardMaterial color={TRUNK_COLOR} roughness={1} />
      </Instances>
      <Instances items={crowns} castShadow>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial roughness={1} flatShading />
      </Instances>
    </>
  )
}
