import { useGLTF } from '@react-three/drei'

import skyScene from '../3d/sky.glb?url'

const Sky = ({ rotationY }) => {
  const { scene } = useGLTF(skyScene)

  return (
    <group rotation={[0, rotationY, 0]}>
      <primitive object={scene} />
    </group>
  )
}

export default Sky