import { useAnimations, useGLTF } from "@react-three/drei"
import { useEffect, useRef } from "react"


const HeroAnimation = () => {
  const group = useRef();
  const { scene, animations } = useGLTF("./bat/scene.gltf");
  const { actions, mixer } = useAnimations(animations, group);

  useEffect(() => {
    if (animations && animations.length > 0) {
      animations.forEach((clip) => {
        actions[clip.name].play();
      });
    }
  }, [actions, animations]);

  useEffect(() => {
    if (mixer) {
      mixer.timeScale = 1.0;
    }
  }, [mixer]);

  return (
    <group ref={group}>
      <hemisphereLight intensity={0.15} groundColor='black' />
      <spotLight
        position={[200, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />
      <primitive
        object={scene}
        scale={0.25}
        position={[0, -2.10, 0.5]}
        rotation={[0, 1.5, 0]}
      />
    </group>
  );
};

export default HeroAnimation;