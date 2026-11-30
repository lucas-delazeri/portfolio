import planeScene from '../3d/plane.glb'
import { useGLTF } from '@react-three/drei'
import { useAnimations } from '@react-three/drei'

import { useEffect } from 'react'

const Plane = ({ isRotating, isScrolling, scrollProgress = 0, ...props }) => {
  const { scene, animations } = useGLTF(planeScene)
  const { actions } = useAnimations(animations, scene)

  useEffect(() => {
    const flight = actions['Take 001']
    if (isRotating || isScrolling) flight.reset().play()

    if (isScrolling) {

    }

    else flight.stop()
  }, [isRotating, isScrolling, actions])

  const { planeScale, planePosition, rotation } = props
  const pitch = scrollProgress * (Math.PI / 12)
  return <primitive object={scene} position={planePosition} scale={planeScale} rotation={[rotation[0] - pitch, rotation[1], rotation[2] - pitch]} />
}

export default Plane