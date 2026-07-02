import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'

function CodeText() {
  return (
    <Text
      position={[0, 0.05, 0.06]}
      fontSize={0.055}
      maxWidth={1.5}
      lineHeight={1.4}
      font="https://fonts.gstatic.com/s/firacode/v21/uU9eCBsR6Z2vfE9aq3bL0fxyUs4tcw4W_D1sJVD7MOzlojwUKaZgNw.woff"
      color="#4f8ef7"
      anchorX="left"
      anchorY="top"
    >
      {`import React, { useState } from 'react'

const Portfolio = () => {
  const [skills] = useState([
    'HTML5', 'CSS3', 'JavaScript',
    'React', 'Tailwind', 'Git'
  ])

  return (
    <div className="portfolio">
      <h1>Vivek Kumar</h1>
      {skills.map(skill => (
        <span key={skill}>{skill}</span>
      ))}
    </div>
  )
}

export default Portfolio`}
    </Text>
  )
}

export default function LaptopModel() {
  const laptopRef = useRef()
  const screenRef = useRef()
  const glowRef = useRef()
  const lidRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (laptopRef.current) {
      laptopRef.current.rotation.y = Math.sin(t * 0.4) * 0.08
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.3 + Math.sin(t * 1.5) * 0.15
    }
  })

  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#1a1a2e',
    metalness: 0.85,
    roughness: 0.15,
    envMapIntensity: 1.5,
  })

  const screenMat = new THREE.MeshStandardMaterial({
    color: '#050510',
    metalness: 0.1,
    roughness: 0.9,
    emissive: new THREE.Color('#0a1628'),
    emissiveIntensity: 0.8,
  })

  return (
    <group ref={laptopRef} position={[0, -0.3, 0]} scale={1.1}>
      {/* Base */}
      <RoundedBox args={[2.4, 0.12, 1.55]} radius={0.06} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial {...bodyMat} />
      </RoundedBox>

      {/* Keyboard area */}
      <RoundedBox args={[2.1, 0.01, 1.2]} radius={0.02} position={[0, 0.065, 0.05]}>
        <meshStandardMaterial color="#111122" metalness={0.5} roughness={0.8} />
      </RoundedBox>

      {/* Trackpad */}
      <RoundedBox args={[0.65, 0.008, 0.42]} radius={0.04} position={[0, 0.065, 0.46]}>
        <meshStandardMaterial color="#1e1e35" metalness={0.6} roughness={0.3} />
      </RoundedBox>

      {/* Lid */}
      <group ref={lidRef} position={[0, 0.06, -0.775]} rotation={[-1.1, 0, 0]}>
        {/* Screen bezel */}
        <RoundedBox args={[2.4, 1.5, 0.1]} radius={0.08} smoothness={4} position={[0, 0.75, 0]}>
          <meshStandardMaterial {...bodyMat} />
        </RoundedBox>

        {/* Screen surface */}
        <group ref={screenRef} position={[0, 0.75, 0.056]}>
          <RoundedBox args={[2.18, 1.32, 0.01]} radius={0.04} smoothness={4}>
            <meshStandardMaterial {...screenMat} />
          </RoundedBox>

          {/* Glow effect */}
          <mesh ref={glowRef} position={[0, 0, 0.006]}>
            <planeGeometry args={[2.18, 1.32]} />
            <meshBasicMaterial
              color="#4f8ef7"
              transparent
              opacity={0.06}
              depthWrite={false}
            />
          </mesh>

          {/* Code text */}
          <group position={[-0.95, 0.55, 0.01]}>
            <CodeText />
          </group>

          {/* Screen glow ring */}
          <pointLight position={[0, 0, 0.5]} intensity={3} color="#4f8ef7" distance={3} />
        </group>
      </group>

      {/* Under-glow */}
      <pointLight position={[0, -0.5, 0]} intensity={1.5} color="#8b5cf6" distance={4} />
    </group>
  )
}
