import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useRef, useState } from 'react'
import { Center, useGLTF } from '@react-three/drei'
import { useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'
import HomeInfo from '../components/HomeInfo'
import SkyModel from '../assets/models/Sky'
import Plane from '../assets/models/plane'
import islandScene from '../assets/3d/island.glb?url'

const islandPosition = [0, 3, -43]
const islandRotation = [0.1, 4.7, 0]

const getStageFromRotation = (rotation) => {
  const fullTurn = 2 * Math.PI
  const normalizedRotation = ((rotation % fullTurn) + fullTurn) % fullTurn

  if (normalizedRotation >= 2.4 && normalizedRotation < 2.6) return 1
  if (normalizedRotation >= 0.85 && normalizedRotation < 1.3) return 2
  if (normalizedRotation >= 5.35 && normalizedRotation <= 5.55) return 3
  return ""
}

const IslandModel = ({ isRotating, scrollProgress, setIsRotating, setSkyRotation, setCurrentStage, ...props }) => {
  const { scene } = useGLTF(islandScene)
  const islandRef = useRef(null)
  const lastX = useRef(0)

  useEffect(() => {
    islandRef.current.position.y = islandPosition[1] - scrollProgress * 3
    islandRef.current.rotation.x = islandRotation[0] - scrollProgress * 0.6
  }, [scrollProgress])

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
    setCurrentStage(getStageFromRotation(islandRef.current.rotation.y))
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
  const navigate = useNavigate()
  const isMobile = window.innerWidth < 768
  const islandScale = isMobile ? [0.9, 0.9, 0.9] : [1, 1, 1]
  const [scrollProgress, setScrollProgress] = useState(0)
  const [currentStage, setCurrentStage] = useState(0)
  const [destinationRoute, setDestinationRoute] = useState(null)

  useEffect(() => {
    const updateScrollProgress = () => {
      setScrollProgress(Math.min(window.scrollY / window.innerHeight, 1))
    }

    window.addEventListener('scroll', updateScrollProgress)
    updateScrollProgress()

    return () => window.removeEventListener('scroll', updateScrollProgress)
  }, [])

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

  const planeScrollPosition = [
    planePosition[0],
    planePosition[1] + scrollProgress * 4.5,
    planePosition[2],
  ]

  const handleVisitAbout = (event) => {
    event.preventDefault()
    if (!destinationRoute) setDestinationRoute('/about')
  }

  const handleVisitPortfolio = (event) => {
    event.preventDefault()
    if (!destinationRoute) setDestinationRoute('/projects')
  }

  const handleFlightComplete = () => {
    if (destinationRoute) navigate(destinationRoute)
  }

  return (
    <section className="relative h-[200vh] w-full">
      <div className="sticky top-0 h-screen w-full">
        <div className="absolute top-28 left-0 right-0 z-10 flex items-center justify-center">
          {currentStage && (
            <HomeInfo
              currentStage={currentStage}
              onVisitAbout={handleVisitAbout}
              onVisitPortfolio={handleVisitPortfolio}
            />
          )}
        </div>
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
              scrollProgress={scrollProgress}
              isRotating={isRotating}
              setIsRotating={setIsRotating}
              setSkyRotation={setSkyRotation}
              setCurrentStage={setCurrentStage}
            />
            <Plane
              scrollProgress={scrollProgress}
              isRotating={isRotating}
              isFlyingToDestination={Boolean(destinationRoute)}
              onFlightComplete={handleFlightComplete}
              planeScale={planeScale}
              planePosition={planeScrollPosition}
              rotation={[0, 20, 0]}
            />
          </Suspense>
        </Canvas>
      </div>
    </section>
  )
}

export default Home