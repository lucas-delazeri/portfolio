import React from 'react'
import planeScene from '../3d/plane.glb'
import { useGLTF } from '@react-three/drei'

const Plane = () => {
  const { scene, animations } = useGLTF(planeScene)

  return (
    <mesh position={[-5, 2, 1]} scale={[2, 2, 2]} rotation={[0, Math.PI / 2, 0]}>
        <primitive object={scene} />
    </mesh>
  )
}

export default Plane