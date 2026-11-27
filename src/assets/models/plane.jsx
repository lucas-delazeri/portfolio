import planeScene from '../3d/plane.glb'
import { useGLTF } from '@react-three/drei'
import { useAnimations } from '@react-three/drei'

import { useEffect } from 'react'

const Plane = ({ isRotating, ...props }) => {
  const { scene, animations } = useGLTF(planeScene)
  const { actions } = useAnimations(animations, scene)

  useEffect(() => {
    const flight = actions['Take 001']
    if (isRotating) flight.reset().play()
    else flight.stop()
  }, [isRotating, actions])

  const { planeScale, planePosition, rotation } = props
  return <primitive object={scene} position={planePosition} scale={planeScale} rotation={rotation} />
}

export default Plane