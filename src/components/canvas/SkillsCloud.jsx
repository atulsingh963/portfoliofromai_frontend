import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

const skills = [
    "React", "Node.js", "Three.js", "Express", "MongoDB",
    "JavaScript", "HTML5", "CSS3", "Git", "Framer",
    "GSAP", "Vite", "Redux", "Tailwind", "Next.js"
];

function Word({ children, ...props }) {
    const color = new THREE.Color();
    const fontProps = { fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false };
    const ref = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame(({ camera }) => {
        // Make text face the camera
        ref.current.quaternion.copy(camera.quaternion);
        // Animate color on hover
        ref.current.material.color.lerp(color.set(hovered ? '#fa2720' : 'white'), 0.1);
    });

    return (
        <Text ref={ref} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)} {...props} {...fontProps} children={children} />
    );
}

function Cloud({ count = 4, radius = 20 }) {
    // Create a spherical distribution of words
    const words = useMemo(() => {
        const temp = [];
        const spherical = new THREE.Spherical();
        const phiSpan = Math.PI / (skills.length + 1);
        const thetaSpan = (Math.PI * 2) / skills.length;

        for (let i = 0; i < skills.length; i++) {
            // Simple spherical distribution
            // Using Fibonacci sphere or random would be better, but let's try a simple randomized-ish spread first
            // actually let's use a proper spherical distribution to ensure they aren't all clumping
            const phi = Math.acos(-1 + (2 * i) / skills.length);
            const theta = Math.sqrt(skills.length * Math.PI) * phi;

            const vec = new THREE.Vector3().setFromSphericalCoords(radius, phi, theta);
            temp.push([vec, skills[i]]);
        }
        return temp;
    }, [radius]);

    const group = useRef();

    useFrame((state, delta) => {
        // Rotate the entire cloud
        group.current.rotation.y += delta * 0.05;
        group.current.rotation.x += delta * 0.02;
    });

    return (
        <group ref={group}>
            {words.map(([pos, word], index) => (
                <Word key={index} position={pos} children={word} />
            ))}
        </group>
    );
}

export default function SkillsCloud() {
    return (
        <Float floatIntensity={2} rotationIntensity={1}>
            <Cloud radius={8} />
        </Float>
    );
}
