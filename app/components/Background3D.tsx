'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function AnimatedStars() {
  const starsRef1 = useRef<THREE.Points>(null!)
  const starsRef2 = useRef<THREE.Points>(null!)
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    // حركة بطيئة وجميلة للنجوم (تأثير عمق)
    if (starsRef1.current) {
      starsRef1.current.rotation.y = time * 0.05
      starsRef1.current.rotation.x = Math.sin(time * 0.1) * 0.12
    }
    if (starsRef2.current) {
      starsRef2.current.rotation.y = time * 0.03
      starsRef2.current.rotation.x = Math.cos(time * 0.08) * 0.1
    }
  })

  return (
    <>
      {/* طبقة النجوم الكبيرة - براقة وواضحة */}
      <Stars 
        ref={starsRef1}
        radius={400}
        depth={100}
        count={2000}
        factor={10}
        saturation={0}
        fade={false}
        speed={1.2}
      />
      {/* طبقة النجوم المتوسطة - للتكامل */}
      <Stars 
        ref={starsRef2}
        radius={500}
        depth={150}
        count={2500}
        factor={6}
        saturation={0}
        fade={false}
        speed={0.8}
      />
    </>
  )
}

function Scene() {
  useFrame((state) => {
    // حركة بسيطة للكاميرا لخلق عمق بصري
    const time = state.clock.getElapsedTime()
    state.camera.position.x = Math.sin(time * 0.3) * 0.15
    state.camera.position.y = Math.cos(time * 0.3) * 0.15
  })

  return (
    <>
      <AnimatedStars />
    </>
  )
}

export default function Background3D() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-black">
      <Canvas 
        dpr={[1, 2.5]} 
        camera={{ position: [0, 0, 1], fov: 75 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}


