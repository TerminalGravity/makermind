'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Center } from '@react-three/drei'

interface ModelPreviewProps {
  stlUrl: string
  onBack: () => void
}

function Model({ url }: { url: string }) {
  // For MVP, show a placeholder cube
  // TODO: Load actual STL using STLLoader
  return (
    <Center>
      <mesh>
        <boxGeometry args={[2, 1, 1]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>
    </Center>
  )
}

export default function ModelPreview({ stlUrl, onBack }: ModelPreviewProps) {
  const handleDownload = () => {
    // TODO: Implement actual STL download
    const link = document.createElement('a')
    link.href = stlUrl
    link.download = 'makermind-design.stl'
    link.click()
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Your Design</h2>
        <p className="text-gray-400">Rotate to inspect, then download to print</p>
      </div>

      {/* 3D Canvas */}
      <div className="canvas-container">
        <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
            <Model url={stlUrl} />
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
            />
            <Environment preset="studio" />
          </Suspense>
        </Canvas>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 px-4 py-3 bg-gray-800 rounded-xl font-medium
                     hover:bg-gray-700 transition-colors"
        >
          ← Refine Design
        </button>
        <button
          onClick={handleDownload}
          className="flex-1 px-4 py-3 bg-maker-500 rounded-xl font-medium
                     hover:bg-maker-400 transition-colors"
        >
          Download STL
        </button>
      </div>

      {/* Dimensions */}
      <div className="bg-gray-800/50 rounded-xl p-4 space-y-2">
        <h3 className="font-medium text-gray-300">Dimensions</h3>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Width</span>
            <p className="text-lg font-mono">82mm</p>
          </div>
          <div>
            <span className="text-gray-500">Depth</span>
            <p className="text-lg font-mono">54mm</p>
          </div>
          <div>
            <span className="text-gray-500">Height</span>
            <p className="text-lg font-mono">41mm</p>
          </div>
        </div>
      </div>

      {/* Print Recommendations */}
      <div className="bg-gray-800/50 rounded-xl p-4 space-y-2">
        <h3 className="font-medium text-gray-300">Print Settings</h3>
        <ul className="text-sm text-gray-400 space-y-1">
          <li>• Layer height: 0.2mm</li>
          <li>• Infill: 20%</li>
          <li>• Supports: Not required</li>
          <li>• Material: PLA or PETG</li>
        </ul>
      </div>
    </div>
  )
}
