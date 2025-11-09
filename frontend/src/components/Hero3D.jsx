import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';
import '../styles/Hero3D.css';

// Animated 3D Mesh Component
function AnimatedMesh() {
  const meshRef = useRef();
  const particlesRef = useRef();

  // Create particles positions
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 100; i++) {
      const t = Math.random() * Math.PI * 2;
      const p = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 2;
      temp.push({
        x: r * Math.sin(t) * Math.cos(p),
        y: r * Math.sin(t) * Math.sin(p),
        z: r * Math.cos(t)
      });
    }
    return temp;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.2;
      meshRef.current.rotation.y = time * 0.3;
    }
    
    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.1;
    }
  });

  return (
    <>
      {/* Main central mesh */}
      <Sphere ref={meshRef} args={[1, 100, 100]} scale={2.5}>
        <MeshDistortMaterial
          color="#00eaff"
          attach="material"
          distort={0.5}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>

      {/* Particle system */}
      <group ref={particlesRef}>
        {particles.map((pos, i) => (
          <mesh key={i} position={[pos.x, pos.y, pos.z]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#00eaff' : '#ff00d4'}
              emissive={i % 2 === 0 ? '#00eaff' : '#ff00d4'}
              emissiveIntensity={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00eaff" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#ff00d4" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#ffffff"
      />
    </>
  );
}

const Hero3D = () => {
  return (
    <section className="hero-section">
      {/* 3D Canvas Background */}
      <div className="canvas-container">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
        >
          <AnimatedMesh />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hero-text"
        >
          <h1 className="hero-title">
            <span className="name-highlight">Yevhenii Kravchuk</span>
          </h1>
          <p className="hero-subtitle">
            Full-Stack Developer & Data Scientist
          </p>
          <p className="hero-specialty">
            LLM/AI Specialist
          </p>
          <div className="hero-info">
            <span className="info-item">29 years old</span>
            <span className="info-divider">•</span>
            <span className="info-item">Ukraine → Arnhem, Netherlands</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="scroll-indicator"
        >
          <div className="scroll-arrow"></div>
          <span>Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero3D;
