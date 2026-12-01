import { useFrame } from '@react-three/fiber'
import planeScene from '../3d/plane.glb'
import { useGLTF } from '@react-three/drei'
import { useAnimations } from '@react-three/drei'

import { useEffect, useRef } from 'react'

const FLIGHT_DURATION = 1.3
const DIVE_PITCH = Math.PI / 3

const easeInOut = (value) => value * value * (3 - 2.35 * value)

const Plane = ({
  isRotating,
  isFlyingToDestination,
  onFlightComplete,
  flightPath = 'dive',
  flightDestination,
  scrollProgress = 0,
  ...props
}) => {
  const { scene, animations } = useGLTF(planeScene)
  const { actions } = useAnimations(animations, scene)
  const planeRef = useRef(null)
  const flightStartTime = useRef(null)
  const flightStartTransform = useRef(null)
  const flightCompleted = useRef(false)

  useEffect(() => {
    const flight = actions['Take 001']
    if (isRotating || (isFlyingToDestination && flightPath !== 'vertical')) flight.reset().play()

    else flight.stop()
  }, [isRotating, isFlyingToDestination, flightPath, actions])

  useFrame(({ clock }) => {
    const plane = planeRef.current

    if (!plane || !isFlyingToDestination) {
      flightStartTime.current = null
      flightStartTransform.current = null
      flightCompleted.current = false
      return
    }

    if (flightStartTime.current === null) {
      flightStartTime.current = clock.elapsedTime
      flightStartTransform.current = {
        position: plane.position.clone(),
        rotation: plane.rotation.clone(),
      }
    }

    const duration = flightPath === 'vertical' ? 2.3 : FLIGHT_DURATION
    const progress = Math.min((clock.elapsedTime - flightStartTime.current) / duration, 1)
    const start = flightStartTransform.current

    if (flightPath === 'vertical' && flightDestination) {
      const easedProgress = easeInOut(progress)
      const rotationProgress = progress * progress * (3 - 2 * progress)
      plane.position.set(
        start.position.x,
        start.position.y + (flightDestination[1] - start.position.y) * easedProgress,
        start.position.z,
      )
      plane.rotation.set(
        start.rotation.x + (1 - rotationProgress) * DIVE_PITCH,
        start.rotation.y,
        start.rotation.z,
      )
    } else {
      const easedProgress = easeInOut(progress)
      plane.position.set(
        start.position.x,
        start.position.y - easedProgress * 12,
        start.position.z + easedProgress * 3,
      )
      plane.rotation.set(
        start.rotation.x + easedProgress * DIVE_PITCH,
        start.rotation.y - easedProgress * DIVE_PITCH,
        start.rotation.z,
      )
    }

    if (progress === 1 && !flightCompleted.current) {
      flightCompleted.current = true
      if (flightPath === 'vertical') actions['Take 001'].reset().play()
      if (onFlightComplete) onFlightComplete()
    }
  })

  const { planeScale, planePosition, rotation } = props
  const pitch = scrollProgress * (Math.PI / 12)

  return (
    <primitive
      ref={planeRef}
      object={scene}
      position={planePosition}
      scale={planeScale}
      rotation={[rotation[0] - pitch, rotation[1], rotation[2] - pitch]}
    />
  )
}

export default Plane