import { Center, useGLTF } from "@react-three/drei";

function Model({ name }) {
  const { scene } = useGLTF(`/models/durar/${name}.glb`, true);
  return (
    <group rotation={[0, 160.5, 0]}>
      <Center scale={0.2}>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default Model;
