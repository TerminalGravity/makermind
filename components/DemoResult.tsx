'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Center, RoundedBox } from '@react-three/drei'
import { getDemoConversation, type DemoSurface } from '@/lib/demo'

interface DemoResultProps {
  surface: DemoSurface
  onTryReal: () => void
}

function DemoModel() {
  return (
    <Center>
      <group>
        {/* Base */}
        <RoundedBox args={[2, 0.3, 1.3]} radius={0.05} smoothness={4} position={[0, 0.15, 0]}>
          <meshStandardMaterial color="#1a1a1a" roughness={0.3} />
        </RoundedBox>
        
        {/* Back rest */}
        <RoundedBox args={[2, 1.2, 0.2]} radius={0.05} smoothness={4} position={[0, 0.6, -0.55]}>
          <meshStandardMaterial color="#1a1a1a" roughness={0.3} />
        </RoundedBox>

        {/* AirPods slot */}
        <RoundedBox args={[0.5, 0.15, 0.25]} radius={0.02} smoothness={4} position={[-0.5, 0.35, 0.2]}>
          <meshStandardMaterial color="#22c55e" roughness={0.2} />
        </RoundedBox>

        {/* Watch puck area */}
        <mesh position={[0.5, 0.35, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 32]} />
          <meshStandardMaterial color="#22c55e" roughness={0.2} />
        </mesh>
      </group>
    </Center>
  )
}

export default function DemoResult({ surface, onTryReal }: DemoResultProps) {
  const conversation = getDemoConversation(surface.id)
  const design = conversation?.resultDesign || {
    name: 'Custom Design',
    dimensions: { width: 80, depth: 52, height: 45 },
    printTime: '1h 30m',
    material: 'Bambu PLA Basic',
    infill: 20,
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-maker-500/20 text-maker-400 
                        rounded-full text-sm font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Design Complete
        </div>
        <h1 className="text-2xl font-bold">{design.name}</h1>
        <p className="text-gray-400 text-sm">
          Custom fit for your {surface.name.toLowerCase()}
        </p>
      </div>

      {/* 3D Preview */}
      <div className="canvas-container">
        <Canvas camera={{ position: [3, 2, 3], fov: 50 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.4} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <spotLight position={[-10, 5, 10]} angle={0.15} penumbra={1} intensity={0.5} />
            <DemoModel />
            <OrbitControls
              enablePan={false}
              enableZoom={true}
              enableRotate={true}
              autoRotate
              autoRotateSpeed={1}
            />
            <Environment preset="studio" />
          </Suspense>
        </Canvas>
      </div>

      {/* Specifications */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-800/50 rounded-xl p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Dimensions</p>
          <p className="font-mono text-lg">
            {design.dimensions.width}×{design.dimensions.depth}×{design.dimensions.height}
            <span className="text-gray-500 text-sm">mm</span>
          </p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Print Time</p>
          <p className="font-mono text-lg">{design.printTime}</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Material</p>
          <p className="text-sm font-medium">{design.material}</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Infill</p>
          <p className="font-mono text-lg">{design.infill}%</p>
        </div>
      </div>

      {/* Download Buttons (Demo) */}
      <div className="space-y-3">
        <button
          disabled
          className="w-full py-4 bg-gray-700 rounded-xl font-medium text-gray-400
                     cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download 3MF
          <span className="text-xs bg-gray-600 px-2 py-0.5 rounded">Demo Only</span>
        </button>

        <p className="text-center text-gray-500 text-sm">
          Downloads are disabled in demo mode
        </p>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-maker-500/20 to-maker-600/20 border border-maker-500/30 
                      rounded-xl p-6 text-center">
        <h3 className="font-semibold text-lg mb-2">Ready to design for your space?</h3>
        <p className="text-gray-400 text-sm mb-4">
          Use your phone camera to scan any area and get custom designs that fit perfectly.
        </p>
        <button
          onClick={onTryReal}
          className="px-6 py-3 bg-maker-500 hover:bg-maker-400 rounded-xl font-medium
                     transition-colors"
        >
          Start Scanning →
        </button>
      </div>
    </div>
  )
}
