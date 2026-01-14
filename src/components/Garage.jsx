
import { OrbitControls, useGLTF } from '@react-three/drei';
import { useLoader } from '@react-three/fiber'
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber'
import { useEffect } from 'react';

function CameraSetup() {
    const { camera } = useThree();
    
    useEffect(() => {
        camera.position.set(0, 2, 9);
        camera.lookAt(0, 1, 0);
        camera.fov = 50;
        camera.updateProjectionMatrix();
    }, [camera]);
    
    return null;
}

export default function Garage({ modelSrc, selectedCar }) {

    const garage = useGLTF('/models/interior.glb')
    const car = useGLTF(modelSrc)
    console.log(modelSrc);

    useEffect(() => {
        const setShadows = (scene) => {
            scene.traverse((obj) => {
            if (obj.isMesh) {
                obj.castShadow = true
                obj.receiveShadow = true
            }
            })
        }
        setShadows(car.scene)
        setShadows(garage.scene)
    }, [car, garage])


    return (
        <div className="h-screen bg-white relative">
            <div className="text-2xl absolute flex justify-around w-250 gap-5 text-center h-fit border-2 border-b-gray-500 shadow-lg/40 border-r-gray-500 rounded-2xl overflow-clip border-white backdrop-blur-lg right-1/2 translate-x-1/2 top-58 z-10 py-5 px-3 bg-white/10">
                {
                    Object.entries(selectedCar.specs).map(([key, value]) => (
                        <div key={key} className="flex flex-col items-center w-fit text-pretty">
                            <span className="font-bold uppercase text-3xl">{key}</span>
                            <span className="text-md">{value}</span>
                        </div>
                    ))
                }
            </div>
            <Canvas shadows frameloop='demand' >
                <CameraSetup />
                <directionalLight
                    position={[0, 6, -4]}
                    intensity={2}
                    castShadow
                    shadow-mapSize-width={1024}
                    shadow-mapSize-height={1024}
                    shadow-camera-near={0.5}
                    shadow-camera-far={50}
                    shadow-camera-left={-10}
                    shadow-camera-right={10}
                    shadow-camera-top={10}
                    shadow-camera-bottom={-10}
                    shadow-bias={-0.0002}
                    />
                {/* Fill light (keep low or shadows vanish) */}
                <ambientLight intensity={0.5} />
                {/* Optional rim light */}
                <pointLight position={[5, 3, 0]} intensity={12} />
                <pointLight position={[-5, 3, 0]} intensity={12} />
                <pointLight position={[0, 2, 5.2]} intensity={12} />
                <pointLight position={[0, 1, 6]} intensity={12} />
                <primitive object={car.scene} scale={1} position={[0.2, -0.1, 4]} rotation={[0, 1.56, 0]} />
                <primitive object={garage.scene} scale={1} rotation={[0, 1.56, 0]} position={[0, -0.1, 4]} />         
                <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
            </Canvas>
        </div>
    )
}