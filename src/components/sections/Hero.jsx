import React from 'react';
import HeroScene from '../canvas/HeroScene';
import { motion } from 'framer-motion';
import './Hero.css';

export default function Hero() {
    return (
        <section className="hero-container">
            {/* 3D Background */}
            <HeroScene />

            {/* Content Overlay */}
            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-text-content"
                >
                    <h1 className="hero-title">
                        Hi, I'm <span className="highlight-text">Atul</span>
                    </h1>
                    <p className="hero-subtitle">
                        I develop 3D visuals, user <br /> interfaces and web applications.
                    </p>

                    <div className="hero-buttons">
                        <button className="btn-primary">
                            Hire Me
                        </button>
                        <button className="btn-outline" onClick={() => document.getElementById('profile').scrollIntoView({ behavior: 'smooth' })}>
                            View Work
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hero-image-container"
                >
                    {/* PLACEHOLDER IMAGE - User should replace this URL or file */}
                    <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80"
                        alt="Atul"
                        className="hero-image"
                    />
                </motion.div>
            </div>

            {/* Scroll indicator interaction */}
            <div className="scroll-indicator-container">
                <a href="#about">
                    <div className="scroll-mouse">
                        <motion.div
                            animate={{
                                y: [0, 24, 0]
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                repeatType: 'loop'
                            }}
                            className="scroll-dot"
                        />
                    </div>
                </a>
            </div>
        </section>
    );
}
