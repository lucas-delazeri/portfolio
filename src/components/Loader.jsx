import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

const Loader = () => {
  const ring = useRef(null)

  useFrame((_, delta) => {
    ring.current.rotation.z += delta * 2
  })

  return (
    <mesh ref={ring}>
      <torusGeometry args={[0.7, 0.08, 16, 64]} />
      <meshBasicMaterial color="#3b82f6" />
    </mesh>
  )
}

export default Loader