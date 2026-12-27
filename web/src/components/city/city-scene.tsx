import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useMemo, useState } from 'react'

import { type BuildingData, getCityRadius } from '@/lib/city-layout'

import { Building } from './building'
import { CityPark } from './city-park'
import { ConstructionLots } from './construction-lots'
import { FreezeShadows } from './freeze-shadows'
import { Ground } from './ground'
import { Landscape } from './landscape/landscape'
import { ShowcaseFraming, WIDE_SCREEN } from './showcase-framing'
import { HORIZON_COLOR, Sky } from './sky'

/** Intervalo, em segundos, entre um prédio começar a subir e o próximo. */
const GROWTH_DELAY = 0.03

interface CitySceneProps {
  buildings: BuildingData[]
  selectedName: string | null
  onSelect: (repoName: string | null) => void
  /** Fundo da tela inicial: gira sozinha, sem controles, e abre espaço para o texto. */
  isShowcase?: boolean
}

export default function CityScene({
  buildings,
  selectedName,
  onSelect,
  isShowcase = false,
}: CitySceneProps) {
  const radius = useMemo(() => getCityRadius(buildings), [buildings])
  const [autoRotate, setAutoRotate] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  // Em tela estreita a câmera recua para a cidade caber na largura
  const [aspect] = useState(() => window.innerWidth / window.innerHeight)
  // Na vitrine sem espaço ao lado, recua mais para a torre não passar pelo texto
  const [isStacked] = useState(
    () => isShowcase && window.innerWidth < WIDE_SCREEN,
  )
  const distance =
    (radius * 1.35 + 10) *
    (isStacked ? Math.max(1.4, 1.08 / aspect) : Math.max(1, 0.9 / aspect))
  const shadowSize = radius + 8

  return (
    <Canvas
      flat
      shadows
      dpr={[1, 2]}
      // Na vitrine, o toque passa direto para a página poder rolar
      style={{ pointerEvents: isShowcase ? 'none' : 'auto' }}
      camera={{
        position: [distance * 0.75, distance * 0.36, distance * 0.75],
        fov: 42,
        near: 0.5,
        far: distance * 12,
      }}
      onPointerMissed={() => onSelect(null)}
    >
      {isShowcase && <ShowcaseFraming />}
      <FreezeShadows after={buildings.length * GROWTH_DELAY + 1.5} />
      <Sky distance={distance} />
      <fog attach="fog" args={[HORIZON_COLOR, distance * 1.5, distance * 4]} />

      {/* Luz do céu, que clareia tudo por igual, e o luar, que faz as sombras */}
      <hemisphereLight args={['#c9d2ee', '#565d78', 1.5]} />
      <directionalLight
        position={[-radius, radius * 1.4 + 10, radius * 0.6]}
        intensity={1.3}
        color="#e8ecff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-normalBias={0.05}
      >
        <orthographicCamera
          attach="shadow-camera"
          args={[
            -shadowSize,
            shadowSize,
            shadowSize,
            -shadowSize,
            0.1,
            radius * 5 + 40,
          ]}
        />
      </directionalLight>

      <Ground buildings={buildings} radius={distance * 6.5} />
      <CityPark />
      <ConstructionLots buildings={buildings} />
      <Landscape buildings={buildings} distance={distance} />

      {buildings.map((building, index) => (
        <Building
          key={building.repo.name}
          building={building}
          delay={index * GROWTH_DELAY}
          isSelected={building.repo.name === selectedName}
          onSelect={onSelect}
        />
      ))}

      <OrbitControls
        makeDefault
        target={[0, 5, 0]}
        autoRotate={autoRotate}
        autoRotateSpeed={0.5}
        onStart={() => setAutoRotate(false)}
        minDistance={6}
        maxDistance={distance * 2}
        maxPolarAngle={Math.PI / 2.1}
      />
    </Canvas>
  )
}
