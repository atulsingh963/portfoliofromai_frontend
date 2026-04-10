import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import SkillsCloud from '../canvas/SkillsCloud';
import './Skills.css';

export default function Skills() {
    return (
        <section className="skills-container" id="skills">
            <div className="skills-heading">
                My Skills
                <p className="skills-subtext">Hover over technologies</p>
            </div>

            <div className="canvas-wrapper-skills">
                <Canvas camera={{ position: [0, 0, 20], fov: 50 }}>
                    <ambientLight intensity={1} />
                    <pointLight position={[10, 10, 10]} />

                    <Suspense fallback={null}>
                        <SkillsCloud />
                    </Suspense>

                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
            </div>
        </section>
    );
}
