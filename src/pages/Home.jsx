import { Canvas } from '@react-three/fiber'
import { Suspense, useRef, useState } from 'react'
import { Center, useGLTF } from '@react-three/drei'
import Loader from '../components/Loader'
import SkyModel from '../assets/models/Sky'
import Plane from '../assets/models/plane'
import islandScene from '../assets/3d/island.glb?url'

const IslandModel = ({ isRotating, setIsRotating, setSkyRotation, ...props }) => {
  const { scene } = useGLTF(islandScene)
  const islandRef = useRef(null)
  const lastX = useRef(0)

  const handlePointerDown = (event) => {
    event.stopPropagation()
    lastX.current = event.clientX
    setIsRotating(true)
    event.target.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event) => {
    if (!isRotating) return

    event.stopPropagation()
    const rotationDelta = (event.clientX - lastX.current) * 0.01
    islandRef.current.rotation.y += rotationDelta
    setSkyRotation((rotation) => rotation + rotationDelta)
    lastX.current = event.clientX
  }

  const handlePointerUp = (event) => {
    event.stopPropagation()
    setIsRotating(false)
    event.target.releasePointerCapture(event.pointerId)
  }

  return (
    <group
      ref={islandRef}
      {...props}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  )
}

const Home = () => {
  const isMobile = window.innerWidth < 768
  const islandScale = isMobile ? [0.9, 0.9, 0.9] : [1, 1, 1]
  const islandPosition = [0, 3, -43]
  const islandRotation = [0.1, 4.7, 0]

  const adjustPlaneForScreenSize = () => {
    let screenScale, screenPosition;

    if (window.innerWidth < 768) {
      screenScale = [1.5, 1.5, 1.5];
      screenPosition = [0, -1.5, 0];
    } else {
      screenScale = [3, 3, 3];
      screenPosition = [0, -1, -5];
    }

    return [screenScale, screenPosition];
  }

  const [planeScale, planePosition] = adjustPlaneForScreenSize()
  const [isRotating, setIsRotating] = useState(false)
  const [skyRotation, setSkyRotation] = useState(0)

  return (
    <section className="w-full h-screen relative">
      <Canvas
        className={`w-full h-screen bg-transparent ${isRotating ? 'cursor-grabbing' : 'cursor-grab'}  `}
        camera={{ near: 0.1, far: 1000, position: [0, 0, 5], fov: 75 }}
      >
        <Suspense fallback={<Loader />}>
          <directionalLight position={[10, 10, 10]} intensity={1.5} />
          <ambientLight intensity={0.6} />
          <hemisphereLight skyColor="#b1e1ff" groundColor="#000000" intensity={0.01} />
          <SkyModel rotationY={skyRotation} />
          <IslandModel
            position={islandPosition}
            scale={islandScale}
            rotation={islandRotation}
            isRotating={isRotating}
            setIsRotating={setIsRotating}
            setSkyRotation={setSkyRotation}
          />
          <Plane
            isRotating={isRotating}
            planeScale={planeScale}
            planePosition={planePosition}
            rotation={[0, 20, 0]}
          />
        </Suspense>
      </Canvas>
    </section>
  )
}

export default Home