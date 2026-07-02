import { useEffect, useRef, Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, Environment, MeshDistortMaterial } from '@react-three/drei'
import LaptopModel from './LaptopModel'
import './Hero.css'

function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 2]}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#4f8ef7" />
      <directionalLight position={[-5, -2, -5]} intensity={0.6} color="#8b5cf6" />
      <pointLight position={[0, 2, 2]} intensity={2} color="#4f8ef7" />
      <Suspense fallback={null}>
        <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
          <LaptopModel />
        </Float>
        <Environment preset="night" />
      </Suspense>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.8}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 3}
      />
    </Canvas>
  )
}

export default function Hero() {
  const scrollToSection = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="hero">
      {/* Ambient Background */}
      <div className="hero-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <div className="hero-inner container">
        {/* Left: Text */}
        <div className="hero-text">


          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Hi, I'm<br />
            <span className="gradient-text">Vivek Kumar</span>
          </motion.h1>

          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            <span className="badge-pulse" />
            Available for opportunities
          </motion.div>

          <motion.div
            className="hero-type-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            <span className="type-prefix">I build </span>
            <TypeAnimation
              sequence={[
                'scalable web apps.', 2000,
                'Laravel backends.', 2000,
                'beautiful interfaces.', 2000,
                'full-stack solutions.', 2000,
              ]}
              wrapper="span"
              cursor
              repeat={Infinity}
              className="type-animated"
            />
          </motion.div>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Motivated Full-Stack Web Developer and current MCA student with hands-on
            experience in building scalable web applications. Proficient in PHP and
            Laravel, with a strong focus on clean architecture and performance.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
          >
            <button
              className="btn-primary hero-btn-primary"
              onClick={() => scrollToSection('#projects')}
            >
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button
              className="btn-secondary"
              onClick={() => scrollToSection('#contact')}
            >
              Contact Me
            </button>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.6 }}
          >
            {[
              { num: '15+', label: 'Projects' },
              { num: '5+', label: 'Certifications' },
              { num: '3+', label: 'Years Learning' },
            ].map((s, i) => (
              <div key={i} className="stat-item">
                <span className="stat-num gradient-text">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D Canvas */}
        <motion.div
          className="hero-canvas-wrap"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="canvas-glow" />
          <HeroCanvas />
        </motion.div>
      </div>

    </section>
  )
}
