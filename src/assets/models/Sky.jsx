import { useGLTF } from '@react-three/drei'
import skyScene from '../3d/sky.glb?url'

const Sky = (props) => {
  const { scene } = useGLTF(skyScene)
  return (
    <primitive object={scene} {...props} />
  )
}

export default Sky