'use client'

import { useState, Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, PresentationControls, Float, Html, useProgress } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import { Button } from '@/components/ui/button'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/icons'
import { cars } from '@/lib/data'

// Loading component for 3D scene
function Loader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 border-4 border-[#FF6B35] border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-white font-medium">{progress.toFixed(0)}%</p>
      </div>
    </Html>
  )
}

// Placeholder car model (stylized box car)
function CarModel({ color, isActive }: { color: string; isActive: boolean }) {
  const meshRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (meshRef.current && isActive) {
      // Subtle idle animation - slow rotation
      meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.1
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={meshRef}>
        {/* Car body */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[4, 1, 2]} />
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Car cabin */}
        <mesh position={[0, 1.2, 0]} castShadow>
          <boxGeometry args={[2.5, 0.8, 1.8]} />
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Windows */}
        <mesh position={[0, 1.2, 0.91]}>
          <boxGeometry args={[2.3, 0.6, 0.05]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 1.2, -0.91]}>
          <boxGeometry args={[2.3, 0.6, 0.05]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Front wheel left */}
        <mesh position={[-1.2, 0.3, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
        </mesh>

        {/* Front wheel right */}
        <mesh position={[-1.2, 0.3, -1.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
        </mesh>

        {/* Rear wheel left */}
        <mesh position={[1.2, 0.3, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
        </mesh>

        {/* Rear wheel right */}
        <mesh position={[1.2, 0.3, -1.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
        </mesh>

        {/* Headlights */}
        <mesh position={[-2.01, 0.5, 0.6]}>
          <boxGeometry args={[0.05, 0.2, 0.3]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[-2.01, 0.5, -0.6]}>
          <boxGeometry args={[0.05, 0.2, 0.3]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
        </mesh>

        {/* Taillights */}
        <mesh position={[2.01, 0.5, 0.6]}>
          <boxGeometry args={[0.05, 0.15, 0.25]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[2.01, 0.5, -0.6]}>
          <boxGeometry args={[0.05, 0.15, 0.25]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.3} />
        </mesh>

        {/* Grille */}
        <mesh position={[-2.01, 0.5, 0]}>
          <boxGeometry args={[0.05, 0.4, 0.8]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  )
}

// Scene component
function Scene({ currentCarIndex }: { currentCarIndex: number }) {
  const currentCar = cars[currentCarIndex]

  return (
    <>
      <PresentationControls
        global
        rotation={[0, 0.3, 0]}
        polar={[-Math.PI / 4, Math.PI / 4]}
        azimuth={[-Math.PI / 4, Math.PI / 4]}
      >
        <CarModel color={currentCar.color} isActive={true} />
      </PresentationControls>

      {/* Ground reflection */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial
          color="#0a0a0a"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        intensity={1}
        castShadow
      />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />

      <Environment preset="city" />
    </>
  )
}

export function CarSelector() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const currentCar = cars[currentIndex]

  const goToNext = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cars.length)
      setIsTransitioning(false)
    }, 300)
  }

  const goToPrev = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cars.length) % cars.length)
      setIsTransitioning(false)
    }, 300)
  }

  return (
    <section id="cars" className="py-24 bg-gradient-to-b from-[#0A2540] to-[#1a3a5c] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <span className="text-[#FF6B35] font-semibold text-sm uppercase tracking-wider">
            Our Expertise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-2 mb-4">
            Select Your Vehicle
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            We specialize in premium European vehicles. Select your car brand to see our tailored services.
          </p>
        </motion.div>

        {/* 3D Car Display */}
        <div className="relative h-[400px] md:h-[500px] mb-8">
          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-all"
            aria-label="Previous car"
          >
            <ChevronLeftIcon size={28} className="text-white" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-all"
            aria-label="Next car"
          >
            <ChevronRightIcon size={28} className="text-white" />
          </button>

          {/* 3D Canvas */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [8, 4, 8], fov: 35 }}
              >
                <Suspense fallback={<Loader />}>
                  <Scene currentCarIndex={currentIndex} />
                </Suspense>
              </Canvas>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Car Info */}
        <motion.div
          key={currentCar.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center mb-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {currentCar.brandName}
          </h3>
          <p className="text-white/60 text-lg">{currentCar.modelName}</p>
        </motion.div>

        {/* Brand Logos */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {cars.map((car, index) => (
            <button
              key={car.id}
              onClick={() => {
                if (index !== currentIndex && !isTransitioning) {
                  setIsTransitioning(true)
                  setTimeout(() => {
                    setCurrentIndex(index)
                    setIsTransitioning(false)
                  }, 300)
                }
              }}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                index === currentIndex
                  ? 'bg-[#FF6B35] text-white'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              {car.brandName}
            </button>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mb-8">
          {cars.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (index !== currentIndex && !isTransitioning) {
                  setIsTransitioning(true)
                  setTimeout(() => {
                    setCurrentIndex(index)
                    setIsTransitioning(false)
                  }, 300)
                }
              }}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-[#FF6B35] w-8'
                  : 'bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to ${cars[index].brandName}`}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            variant="accent"
            size="lg"
            className="px-8"
          >
            View {currentCar.brandName} Services
          </Button>
        </div>
      </div>
    </section>
  )
}
