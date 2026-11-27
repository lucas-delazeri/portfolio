import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { useGLTF, OrbitControls } from '@react-three/drei'
import Loader from '../components/Loader'
import SkyModel from '../assets/models/sky'
import Plane from '../assets/models/plane'
import islandScene from '../assets/3d/island.glb?url'

const IslandModel = (props) => {
  const { scene } = useGLTF(islandScene)
  return <primitive object={scene} {...props} />
}

const Home = () => {
  const isMobile = window.innerWidth < 768
  const islandScale = isMobile ? [0.9, 0.9, 0.9] : [1, 1, 1]
  const islandPosition = [0, -6.5, -43]
  const islandRotation = [0.1, 4.7, 0]

  return (
    <section className="w-full h-screen relative">
      <Canvas
        className="w-full h-screen bg-transparent"
        camera={{ near: 0.1, far: 1000, position: [0, 0, 5], fov: 75 }}
      >
        <Suspense fallback={<Loader />}>
          <directionalLight position={[10, 10, 10]} intensity={1.5} />
          <ambientLight intensity={0.6} />
          <hemisphereLight skyColor="#b1e1ff" groundColor="#000000" intensity={0.01} />
          <SkyModel />
          <IslandModel
            position={islandPosition}
            scale={islandScale}
            rotation={islandRotation}
          />
          <Plane />
        </Suspense>
        <OrbitControls />
      </Canvas>
    </section>
  )
}

export default Home