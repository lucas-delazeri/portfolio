import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import SkyModel from '../assets/models/Sky'
import Loader from '../components/Loader'
import Plane from '../assets/models/plane'

const Projects = () => {
  const isMobile = window.innerWidth < 768
  const planeScale = isMobile ? [1.5, 1.5, 1.5] : [3, 3, 3]
  const planePosition = isMobile ? [-1, 5, 0] : [-6, 5, -5]
  const planeDestination = isMobile ? [-1, -1.5, 0] : [-3, -1.5, -5]

  return (
    <section className="relative min-h-screen w-full">
      <div className="pointer-events-none fixed inset-0 z-0">
        <Canvas
          className="h-full w-full"
          camera={{ near: 0.1, far: 1000, position: [0, 0, 5], fov: 75 }}
        >
          <Suspense fallback={<Loader />}>
            <directionalLight position={[10, 10, 10]} intensity={1.5} />
            <ambientLight intensity={0.6} />
            <hemisphereLight skyColor="#b1e1ff" groundColor="#000000" intensity={0.01} />
            <SkyModel rotationY={0} />
            <Plane
              isFlyingToProjects
              flightPath="vertical"
              flightDestination={planeDestination}
              planeScale={planeScale}
              planePosition={planePosition}
              rotation={[0, 20, 0]}
            />
          </Suspense>
        </Canvas>
      </div>
    </section>
  )
}

export default Projects