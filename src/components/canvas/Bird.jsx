import { OrbitControls, useAnimations, useGLTF } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { Suspense, useEffect, useRef } from "react"
import * as THREE from 'three'

const BirdCanvas = () => {

    const group = useRef()
    const { scene, animations } = useGLTF('./bird/scene.gltf')
    const { actions, names } = useAnimations(animations, group)

    useEffect(() => {

        if(names.length > 0 && actions[names[0]]){
            const action = actions[names[0]]
            action.reset();
            action.setLoop(THREE.LoopRepeat, Infinity)
            action.play()
        }
    }, [actions, names])
    return(
        <group ref={group}>
            <primitive object={scene} scale={0.003} position={[0, 0, 0]} />
        </group>
    )
}


const Bird = () => {
    const controlRef = useRef()

    return(
        <Canvas 
            shadows 
            frameloop="always" 
            style={{ width: '100%', height: '100%' }}
            camera={{
                fov: 45,
                near: 0.1,
                far: 1000,
                position: [0, 0, 5]
        }}>

            <ambientLight intensity={0.7} /> 
            <directionalLight position={[5, 10, 5]} intensity={1} castShadow />


            <Suspense fallback={null}>

                <BirdCanvas/>

                <OrbitControls 
                    ref={controlRef}
                    enableZoom={false}
                    enablePan={false}
                    enableRotate={true}
                    autoRotate={false}
                    rotateSpeed={0.8}
                    minDistance={3}
                    maxDistance={10}
                    minPolarAngle={0}
                    maxPolarAngle={Math.PI}
                    minAzimuthAngle={-Infinity}
                    maxAzimuthAngle={Infinity}
                />

            </Suspense>

        </Canvas>
    )
}

export default Bird