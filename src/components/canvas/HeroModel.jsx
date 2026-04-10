import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Torus, MeshDistortMaterial } from '@react-three/drei';

export default function HeroModel() {
    const group = useRef();

    useFrame((state) => {
        // Get mouse position (-1 to 1)
        const { x, y } = state.pointer;

        // Rotate model based on mouse position
        // We dampen the rotation for smoothness
        if (group.current) {
            group.current.rotation.y = (x * 0.5) * (Math.PI / 10);
            group.current.rotation.x = (-y * 0.5) * (Math.PI / 10);
        }

        // Floating animation
        // Sine wave based on clock time
        const t = state.clock.getElapsedTime();
        group.current.position.y = Math.sin(t / 1.5) / 10;
    });

    return (
        <group ref={group}>
            {/* Abstract shape for now - A distorted sphere looks organic and cool */}
            <Sphere args={[1, 100, 200]} scale={2}>
                <MeshDistortMaterial
                    color="#646cff"
                    attach="material"
                    distort={0.5} // Amount of distortion
                    speed={2} // Speed of distortion animation
                    roughness={0}
                />
            </Sphere>
            {/* Example ring around it for depth */}
            <Torus args={[1.5, 0.1, 16, 100]} rotation={[1.5, 0, 0]}>
                <meshStandardMaterial color="hotpink" wireframe />
            </Torus>
        </group>
    );
}
