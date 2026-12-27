import { useMemo } from 'react'

import type { BuildingData } from '@/lib/city-layout'
import { createLandscape } from '@/lib/landscape'

import { Lamps } from './lamps'
import { Roads } from './roads'
import { Skylines } from './skylines'
import { Trees } from './trees'
import { Water } from './water'

interface LandscapeProps {
  buildings: BuildingData[]
  distance: number
}

/** Tudo que fica em volta da cidade. As posições vêm de lib/landscape.ts. */
export function Landscape({ buildings, distance }: LandscapeProps) {
  const landscape = useMemo(
    () => createLandscape(buildings, distance),
    [buildings, distance],
  )

  return (
    <>
      <Water river={landscape.river} lake={landscape.lake} />
      <Roads
        roads={landscape.roads}
        lines={landscape.roadLines}
        bridge={landscape.bridge}
      />
      <Trees trees={landscape.trees} />
      <Lamps lamps={landscape.lamps} />
      <Skylines skylines={landscape.skylines} distance={distance} />
    </>
  )
}
